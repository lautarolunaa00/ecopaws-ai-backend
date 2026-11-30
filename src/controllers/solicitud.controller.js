import { pendiente, errorServidor } from "../utils/respuestas.js";

// TODO: crear la solicitud (solicitante = req.usuario._id, refugio = mascota.refugio). La mascota debe estar disponible y no se permiten solicitudes duplicadas
const crearSolicitud = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: listar las solicitudes del adoptante autenticado
const obtenerMisSolicitudes = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: listar las solicitudes recibidas por el refugio (admin ve todas)
const obtenerSolicitudesRefugio = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: aprobar o rechazar, actualizar el estado de la mascota y avisar al solicitante por mail (Nodemailer)
const revisarSolicitud = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

export {
  crearSolicitud,
  obtenerMisSolicitudes,
  obtenerSolicitudesRefugio,
  revisarSolicitud,
};
