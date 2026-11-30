import { pendiente, errorServidor } from "../utils/respuestas.js";

// TODO: crear usuario con password hasheada (bcryptjs), generar código de 6 dígitos en codigoVerificacion y enviarlo por mail (Nodemailer). verificado arranca en false
const registrar = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: validar credenciales, exigir verificado y enviar el JWT solo por cookie "token"
const iniciarSesion = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: limpiar la cookie "token"
const cerrarSesion = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: comparar el código, marcar verificado = true y borrar el código (uso único)
const verificarEmail = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: generar un código nuevo y reenviar el mail
const reenviarCodigo = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: devolver req.usuario
const obtenerPerfil = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

export {
  registrar,
  iniciarSesion,
  cerrarSesion,
  verificarEmail,
  reenviarCodigo,
  obtenerPerfil,
};
