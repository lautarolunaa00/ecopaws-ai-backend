import crypto from "node:crypto";

import Donacion from "../models/Donacion.js";

import {
  errorServidor,
  errorServicioExterno,
} from "../utils/respuestas.js";

import {
  crearPreferenciaDonacion,
  crearSuscripcionMensual,
  obtenerPagoPorId,
  obtenerSuscripcionPorId,
} from "../services/mercadopago.service.js";

// Verificar la firma de las notificaciones de Mercado Pago
const verificarFirmaWebhook = (req) => {
  const secret = process.env.MP_WEBHOOK_SECRET;
  const xSignature = req.headers["x-signature"];
  const xRequestId = req.headers["x-request-id"];
  const dataId = req.query["data.id"];

  if (!secret || !xSignature || !xRequestId || !dataId) {
    return false;
  }

  const partes = xSignature.split(",");

  const timestamp = partes
    .find((parte) => parte.trim().startsWith("ts="))
    ?.split("=")[1];

  const firmaRecibida = partes
    .find((parte) => parte.trim().startsWith("v1="))
    ?.split("=")[1];

  if (!timestamp || !firmaRecibida) {
    return false;
  }

  const manifest = `id:${String(dataId).toLowerCase()};request-id:${xRequestId};ts:${timestamp};`;

  const firmaCalculada = crypto
    .createHmac("sha256", secret)
    .update(manifest)
    .digest("hex");

  const firmaBuffer = Buffer.from(firmaRecibida, "hex");
  const calculadaBuffer = Buffer.from(firmaCalculada, "hex");

  return (
    firmaBuffer.length === calculadaBuffer.length &&
    crypto.timingSafeEqual(firmaBuffer, calculadaBuffer)
  );
};

// Crear una donación y generar su pago en Mercado Pago
const crearDonacion = async (req, res) => {
  try {
    const { monto, tipo, donanteNombre, donanteEmail } = req.body;

    // Crear primero la donación en MongoDB
    const donacion = await Donacion.create({
      monto,
      tipo,
      donanteNombre: donanteNombre || null,
      donanteEmail: donanteEmail || null,
    });

    try {
      // Crear preferencia o suscripción según el tipo
      const pago =
        tipo === "unica"
          ? await crearPreferenciaDonacion(donacion)
          : await crearSuscripcionMensual(donacion);

      // Guardar los identificadores de Mercado Pago
      if (tipo === "unica") {
        donacion.mpPreferenceId = pago.id;
      } else {
        donacion.mpSubscriptionId = pago.id;
      }

      donacion.estadoCreacionPago = "exitoso";
      donacion.errorCreacionPago = {
        mensaje: null,
        fecha: null,
      };

      await donacion.save();

      return res.status(201).json({
        ok: true,
        message: "Donación creada correctamente",
        init_point: pago.init_point,
        donacion,
      });
    } catch (error) {
      // Conservar la donación aunque falle Mercado Pago
      donacion.estadoCreacionPago = "error";
      donacion.errorCreacionPago = {
        mensaje: "No se pudo crear el pago en Mercado Pago",
        fecha: new Date(),
      };

      await donacion.save();

      return errorServicioExterno(
        res,
        "No se pudo iniciar el pago. La donación quedó registrada."
      );
    }
  } catch (error) {
    return errorServidor(res, error);
  }
};

// Recibir y verificar notificaciones de Mercado Pago
const webhookMercadoPago = async (req, res) => {
  try {
    // Verificar autenticidad de la notificación
    if (!verificarFirmaWebhook(req)) {
      return res.status(401).json({
        ok: false,
        message: "Notificación no autorizada",
      });
    }

    const tipoNotificacion =
      req.query.type || req.body.type;

    const idRecurso = req.query["data.id"];

    // Procesar pagos únicos y cobros de suscripciones
    if (tipoNotificacion === "payment") {
      const pago = await obtenerPagoPorId(idRecurso);

      if (!pago.external_reference) {
        return res.status(200).json({
          ok: true,
          message: "Pago recibido sin referencia de donación",
        });
      }

      const donacion = await Donacion.findById(
        pago.external_reference
      );

      if (!donacion) {
        return res.status(200).json({
          ok: true,
          message: "No se encontró la donación asociada",
        });
      }

      // Comprobar que el importe y la moneda coincidan
      if (
        Number(pago.transaction_amount) !== donacion.monto ||
        pago.currency_id !== donacion.moneda
      ) {
        return res.status(400).json({
          ok: false,
          message: "Los datos del pago no coinciden con la donación",
        });
      }

      let nuevoEstado = "pendiente";

      if (pago.status === "approved") {
        nuevoEstado = "aprobada";
      } else if (
        ["rejected", "cancelled"].includes(pago.status)
      ) {
        nuevoEstado = "rechazada";
      }

      // Actualizar el pago de forma idempotente
      if (donacion.mpPaymentId !== String(pago.id)) {
        donacion.mpPaymentId = String(pago.id);
        donacion.estado = nuevoEstado;

        await donacion.save();
      }

      return res.status(200).json({
        ok: true,
        message: "Notificación de pago procesada",
      });
    }

    // Verificar notificaciones de suscripciones mensuales
    if (tipoNotificacion === "subscription_preapproval") {
      const suscripcion = await obtenerSuscripcionPorId(idRecurso);

      if (suscripcion.external_reference) {
        await Donacion.findOne({
          _id: suscripcion.external_reference,
          mpSubscriptionId: String(suscripcion.id),
        });
      }

      // La autorización de una suscripción no confirma un cobro.
      return res.status(200).json({
        ok: true,
        message: "Notificación de suscripción recibida",
      });
    }

    // Reconocer notificaciones que no procesamos todavía
    return res.status(200).json({
      ok: true,
      message: "Notificación recibida",
    });
  } catch (error) {
    return errorServidor(res, error);
  }
};

// Obtener el historial del usuario autenticado
const obtenerMisDonaciones = async (req, res) => {
  try {
    const donaciones = await Donacion.find({
      usuario: req.usuario._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      ok: true,
      message: "Donaciones obtenidas correctamente",
      donaciones,
    });
  } catch (error) {
    return errorServidor(res, error);
  }
};

export {
  crearDonacion,
  webhookMercadoPago,
  obtenerMisDonaciones,
};
