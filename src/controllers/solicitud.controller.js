import Solicitud from "../models/Solicitud.js";
import Mascota from "../models/Mascota.js";
import {
  correoConfigurado,
  enviarCorreoAprobacion,
  enviarCorreoRechazo,
} from "../config/mailer.js";
import { errorServidor } from "../utils/respuestas.js";

// Crear solicitud de adopción o tránsito
const crearSolicitud = async (req, res) => {
  try {
    const { mascotaId } = req.body;

    // 1. Verificar que la mascota esté disponible
    const mascota = await Mascota.findById(mascotaId);
    if (!mascota || mascota.status !== "disponible") {
      return res.status(400).json({
        ok: false,
        message: "Esta mascota no está disponible",
      });
    }

    // 2. Evitar solicitudes duplicadas del mismo usuario para esta mascota
    const duplicada = await Solicitud.findOne({
      mascotaId,
      usuarioId: req.usuario._id,
    });
    if (duplicada) {
      return res.status(409).json({
        ok: false,
        message: "Ya enviaste una solicitud para esta mascota",
      });
    }

    // 3. Guardar la solicitud
    const solicitud = await Solicitud.create({
      ...req.body,
      usuarioId: req.usuario._id,
    });

    return res.status(201).json({
      ok: true,
      message: "Solicitud enviada correctamente",
      solicitud,
    });
  } catch (error) {
    return errorServidor(res, error);
  }
};

// Listar solicitudes del adoptante logueado
const obtenerMisSolicitudes = async (req, res) => {
  try {
    const solicitudes = await Solicitud.find({ usuarioId: req.usuario._id })
      .populate("mascotaId", "name species images status")
      .sort({ createdAt: -1 });

    return res.status(200).json({ ok: true, solicitudes });
  } catch (error) {
    return errorServidor(res, error);
  }
};
// Listar todas las solicitudes para el panel admin
const obtenerSolicitudesRefugio = async (req, res) => {
  try {
    const solicitudes = await Solicitud.find()
      .populate("usuarioId", "name surname phone email")
      .sort({ createdAt: -1 });

    return res.status(200).json({ ok: true, solicitudes });
  } catch (error) {
    return errorServidor(res, error);
  }
};

// Aprobar o rechazar solicitud, actualizar mascota y enviar mail
const revisarSolicitud = async (req, res) => {
  try {
    const { estado } = req.body;

    // 1. Buscar la solicitud con datos del usuario y de la mascota
    const solicitud = await Solicitud.findById(req.params.id)
      .populate("usuarioId", "name surname email")
      .populate("mascotaId", "name status");

    if (!solicitud) {
      return res.status(404).json({ ok: false, message: "Solicitud no encontrada" });
    }

    // 2. Guardar el nuevo estado ("aprobada" o "rechazada")
    const estadoAnterior = solicitud.estado;
    solicitud.estado = estado;
    await solicitud.save();

    // 3. Actualizar el estado de la mascota según la decisión
    if (solicitud.mascotaId) {
      if (estado === "aprobada") {
        solicitud.mascotaId.status =
          solicitud.tipoSolicitud === "transito" ? "en_transito" : "adoptada";
        await solicitud.mascotaId.save();
      } else if (estado === "rechazada" && estadoAnterior === "aprobada") {
        solicitud.mascotaId.status = "disponible";
        await solicitud.mascotaId.save();
      }
    }

    // 4. Notificar por mail al adoptante
    if (correoConfigurado() && solicitud.usuarioId) {
      const { email, name } = solicitud.usuarioId;
      const nombreMascota = solicitud.mascotaId?.name || "la mascota";

      if (estado === "aprobada") {
        await enviarCorreoAprobacion(email, name, nombreMascota);
      } else {
        await enviarCorreoRechazo(email, name, nombreMascota);
      }
    }

    return res.status(200).json({
      ok: true,
      message: `Solicitud ${estado} correctamente`,
      solicitud,
    });
  } catch (error) {
    return errorServidor(res, error);
  }
};

// Eliminar una solicitud por ID (panel admin)
const eliminarSolicitud = async (req, res) => {
  try {
    const solicitudEliminada = await Solicitud.findByIdAndDelete(req.params.id);

    if (!solicitudEliminada) {
      return res.status(404).json({
        ok: false,
        message: "Solicitud no encontrada",
      });
    }

    return res.status(200).json({
      ok: true,
      message: "Solicitud eliminada correctamente",
    });
  } catch (error) {
    return errorServidor(res, error);
  }
};

export {
  crearSolicitud,
  obtenerMisSolicitudes,
  obtenerSolicitudesRefugio,
  revisarSolicitud,
  eliminarSolicitud,
};
