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
  obtenerCobroAutorizadoPorId,
} from "../services/mercadopago.service.js";

// Verificar la firma de las notificaciones de Mercado Pago
const verificarFirmaWebhook = (req) => {
  const secret = process.env.MP_WEBHOOK_SECRET;
  const xSignature = req.headers["x-signature"];
  const xRequestId = req.headers["x-request-id"];
  const dataId =
    req.query["data.id"] || req.body?.data?.id;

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

  if (!/^[a-f0-9]{64}$/i.test(firmaRecibida)) {
    return false;
  }

  const firmaBuffer = Buffer.from(firmaRecibida, "hex");
  const calculadaBuffer = Buffer.from(firmaCalculada, "hex");

  return (
    firmaBuffer.length === calculadaBuffer.length &&
    crypto.timingSafeEqual(firmaBuffer, calculadaBuffer)
  );
};

// Convertir estados de Mercado Pago a estados de EcoPaws
const obtenerEstadoDonacion = (estadoPago) => {
  if (["approved", "processed"].includes(estadoPago)) {
    return "aprobada";
  }

  if (["rejected", "cancelled"].includes(estadoPago)) {
    return "rechazada";
  }

  return "pendiente";
};

// Comprobar que el importe y la moneda coincidan
const validarDatosPago = (pago, donacion) => {
  return (
    Number(pago.transaction_amount) === donacion.monto &&
    pago.currency_id === donacion.moneda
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
      // Crear preferencia o suscripción
      const pago =
        tipo === "unica"
          ? await crearPreferenciaDonacion(donacion)
          : await crearSuscripcionMensual(donacion);

      // Guardar identificadores de Mercado Pago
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
      console.error(
        "Error al crear el pago:",
        error.response?.data || error.message
      );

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

// Procesar notificaciones de pagos únicos
const procesarPagoUnico = async (idRecurso) => {
  const pago = await obtenerPagoPorId(idRecurso);

  if (!pago.external_reference) {
    return;
  }

  const donacion = await Donacion.findById(
    pago.external_reference
  );

  if (!donacion || donacion.tipo !== "unica") {
    return;
  }

  if (!validarDatosPago(pago, donacion)) {
    throw new Error("Los datos del pago no coinciden con la donación");
  }

  donacion.mpPaymentId = String(pago.id);
  donacion.estado = obtenerEstadoDonacion(pago.status);

  await donacion.save();
};

// Procesar notificaciones de suscripciones
const procesarSuscripcion = async (idRecurso) => {
  const suscripcion = await obtenerSuscripcionPorId(idRecurso);

  if (!suscripcion.external_reference) {
    return;
  }

  const donacion = await Donacion.findOne({
    _id: suscripcion.external_reference,
    mpSubscriptionId: String(suscripcion.id),
    tipo: "mensual",
  });

  if (!donacion) {
    return;
  }

  // La autorización de la suscripción no confirma un cobro.
  // El cobro se procesa con subscription_authorized_payment.
};

// Procesar cobros recurrentes de suscripciones mensuales
const procesarCobroMensual = async (idRecurso) => {
  const cobro = await obtenerCobroAutorizadoPorId(idRecurso);

  if (!cobro.preapproval_id) {
    return;
  }

  const donacion = await Donacion.findOne({
    mpSubscriptionId: String(cobro.preapproval_id),
    tipo: "mensual",
  });

  if (!donacion) {
    return;
  }

  if (!validarDatosPago(cobro, donacion)) {
    throw new Error(
      "Los datos del cobro mensual no coinciden con la donación"
    );
  }

  donacion.mpPaymentId = String(cobro.id);
  donacion.estado = obtenerEstadoDonacion(cobro.status);

  await donacion.save();
};

// Recibir y procesar notificaciones de Mercado Pago
const webhookMercadoPago = async (req, res) => {
  try {
    if (!verificarFirmaWebhook(req)) {
      return res.status(401).json({
        ok: false,
        message: "Notificación no autorizada",
      });
    }

    const tipoNotificacion =
      req.query.type || req.body?.type;

    const idRecurso =
      req.query["data.id"] || req.body?.data?.id;

    if (!idRecurso) {
      return res.status(400).json({
        ok: false,
        message: "Falta el ID del recurso notificado",
      });
    }

    switch (tipoNotificacion) {
      case "payment":
        await procesarPagoUnico(idRecurso);
        break;

      case "subscription_preapproval":
        await procesarSuscripcion(idRecurso);
        break;

      case "subscription_authorized_payment":
        await procesarCobroMensual(idRecurso);
        break;

      default:
        return res.status(200).json({
          ok: true,
          message: "Notificación recibida sin procesamiento",
        });
    }

    return res.status(200).json({
      ok: true,
      message: "Notificación procesada correctamente",
    });
  } catch (error) {
    console.error(
      "Error al procesar webhook:",
      error.response?.data || error.message
    );

    return errorServidor(res, error);
  }
};

// Obtener historial del usuario autenticado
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