import { pendiente, errorServidor } from "../utils/respuestas.js";
import Usuario from "../models/Usuario.js";
import { generarToken, opcionesCookie } from "../utils/jwt.js";
import {
  enviarCorreoVerificacion,
  enviarCorreoRecuperacion,
} from "../config/mailer.js";

// Crear usuario, generar código de verificación y enviarlo por mail
const registrar = async (req, res) => {
  try {
    const { name, surname, phone, email, password } = req.body;

    if (!name || !surname || !phone || !email || !password) {
      return res.status(400).json({
        ok: false,
        error: "Todos los campos son obligatorios",
      });
    }

    const emailNormalizado = email.trim().toLowerCase();

    const usuarioExistente = await Usuario.findOne({
      email: emailNormalizado,
    });

    if (usuarioExistente) {
      return res.status(409).json({
        ok: false,
        error: "Este correo electrónico ya está registrado",
      });
    }

    const usuario = new Usuario({
      name: name.trim(),
      surname: surname.trim(),
      phone: phone.trim(),
      email: emailNormalizado,
      password,
    });

    const verificationCode = usuario.generateVerificationCode();

    await usuario.save();

    await enviarCorreoVerificacion(
      usuario.email,
      usuario.name,
      verificationCode,
    );

    return res.status(201).json({
      ok: true,
      message: "Registro exitoso. Revisá tu correo para verificar tu cuenta",
      usuario: {
        _id: usuario._id,
        name: usuario.name,
        surname: usuario.surname,
        phone: usuario.phone,
        email: usuario.email,
        emailVerified: usuario.emailVerified,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        ok: false,
        error: "Este correo electrónico ya está registrado",
      });
    }

    return errorServidor(res, error);
  }
};

// Reemplazada por login (se mantiene por compatibilidad de exports)
const iniciarSesion = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// Reemplazada por verificarCuentaEmail (se mantiene por compatibilidad de exports)
const verificarEmail = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// Generar un código nuevo y reenviar el mail
const reenviarCodigo = async (req, res) => {
  try {
    const { email } = req.body;
    const usuario = await Usuario.findOne({ email });

    if (!usuario || usuario.emailVerified) {
      return res.status(200).json({
        ok: true,
        message:
          "Si la cuenta existe y no está verificada, recibirás un nuevo código",
      });
    }

    if (usuario.verificationCodeExpires) {
      const fechaGeneracion =
        usuario.verificationCodeExpires.getTime() - 15 * 60 * 1000;

      const tiempoTranscurrido = Date.now() - fechaGeneracion;

      if (tiempoTranscurrido < 60000) {
        return res.status(429).json({
          ok: false,
          message: "Esperá un minuto antes de volver a solicitar el código",
        });
      }
    }

    const verificationCode = usuario.generateVerificationCode();

    await usuario.save();

    await enviarCorreoVerificacion(
      usuario.email,
      usuario.name,
      verificationCode,
    );

    return res.status(200).json({
      ok: true,
      message:
        "Si la cuenta existe y no está verificada, recibirás un nuevo código",
    });
  } catch (error) {
    return errorServidor(res, error);
  }
};

// Devolver req.usuario
const obtenerPerfil = async (req, res) => {
  try {
    return res.status(200).json({
      ok: true,
      usuario: req.usuario,
    });
  } catch (error) {
    return errorServidor(res, error);
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const usuario = await Usuario.findOne({ email }).select("+password");

    if (!usuario) {
      return res.status(401).json({
        ok: false,
        error: "Credenciales inválidas",
      });
    }

    const isPasswordValid = await usuario.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(403).json({
        ok: false,
        error: "Credenciales inválidas",
      });
    }

    if (!usuario.emailVerified) {
      return res.status(403).json({
        ok: false,
        error: "El correo electrónico no ha sido verificado",
      });
    }

    const token = generarToken(usuario._id);

    res.cookie("token", token, opcionesCookie());

    return res.status(200).json({
      ok: true,
      message: "Inicio de sesión exitoso!!",
      token,
      usuario: {
        _id: usuario._id,
        name: usuario.name,
        surname: usuario.surname,
        phone: usuario.phone,
        email: usuario.email,
        role: usuario.role,
        emailVerified: usuario.emailVerified,
      },
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "Error del servidor",
    });
  }
};

// Verificar cuenta por email
const verificarCuentaEmail = async (req, res) => {
  try {
    const { email, verificationCode } = req.body;
    const usuario = await Usuario.findOne({ email });

    if (!usuario) {
      return res.status(404).json({
        ok: false,
        error: "Usuario no encontrado",
      });
    }

    if (usuario.verificationCode !== verificationCode) {
      return res.status(400).json({
        ok: false,
        error: "Código de verificación inválido",
      });
    }

    if (usuario.verificationCodeExpires < Date.now()) {
      return res.status(400).json({
        ok: false,
        error: "El código de verificación ha expirado",
      });
    }

    usuario.emailVerified = true;
    usuario.verificationCode = null;
    usuario.verificationCodeExpires = null;

    await usuario.save();

    return res.status(200).json({
      ok: true,
      message: "Correo electrónico verificado exitosamente",
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "Error del servidor",
    });
  }
};

// Cerrar sesión
const cerrarSesion = async (req, res) => {
  try {
    res.clearCookie("token", opcionesCookie());

    return res.status(200).json({
      ok: true,
      message: "Cierre de sesión exitoso",
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "Error del servidor",
    });
  }
};

// Solicitar recuperación de contraseña
const solicitarRecuperacion = async (req, res) => {
  try {
    const { email } = req.body;
    const emailNormalizado = email.trim().toLowerCase();

    const usuario = await Usuario.findOne({ email: emailNormalizado });

    // Por seguridad, respondemos igual aunque el correo no exista
    if (!usuario) {
      return res.status(200).json({
        ok: true,
        mensaje:
          "Si el correo está registrado, te enviamos un código de recuperación.",
      });
    }

    if (usuario.resetPasswordCodeExpires) {
      const tiempoTranscurrido =
        Date.now() -
        (usuario.resetPasswordCodeExpires.getTime() - 15 * 60 * 1000);
      if (tiempoTranscurrido < 60 * 1000) {
        return res.status(429).json({
          ok: false,
          mensaje: "Esperá un minuto antes de solicitar otro código.",
        });
      }
    }

    const code = usuario.generateResetPasswordCode();
    await usuario.save();

    await enviarCorreoRecuperacion(usuario.email, usuario.name, code);

    return res.status(200).json({
      ok: true,
      mensaje:
        "Si el correo está registrado, te enviamos un código de recuperación.",
    });
  } catch (error) {
    console.error("Error en solicitarRecuperacion:", error);
    return res.status(500).json({
      ok: false,
      error: "Error del servidor al solicitar la recuperación de contraseña.",
    });
  }
};

// Restablecer contraseña usando código de recuperación
const restablecerPassword = async (req, res) => {
  try {
    const { email, resetPasswordCode, password } = req.body;
    const emailNormalizado = email.trim().toLowerCase();

    const usuario = await Usuario.findOne({ email: emailNormalizado });

    if (
      !usuario ||
      !usuario.resetPasswordCode ||
      usuario.resetPasswordCode !== resetPasswordCode.trim()
    ) {
      return res.status(400).json({
        ok: false,
        mensaje: "El código de recuperación es inválido.",
      });
    }

    if (
      !usuario.resetPasswordCodeExpires ||
      usuario.resetPasswordCodeExpires.getTime() < Date.now()
    ) {
      return res.status(400).json({
        ok: false,
        mensaje: "El código de recuperación ha expirado. Solicitá uno nuevo.",
      });
    }

    usuario.password = password;
    usuario.resetPasswordCode = null;
    usuario.resetPasswordCodeExpires = null;

    await usuario.save();

    return res.status(200).json({
      ok: true,
      mensaje: "Contraseña actualizada correctamente. Ya podés iniciar sesión.",
    });
  } catch (error) {
    console.error("Error en restablecerPassword:", error);
    return res.status(500).json({
      ok: false,
      error: "Error del servidor al restablecer la contraseña.",
    });
  }
};

export {
  registrar,
  iniciarSesion,
  cerrarSesion,
  verificarEmail,
  reenviarCodigo,
  obtenerPerfil,
  login,
  verificarCuentaEmail,
  solicitarRecuperacion,
  restablecerPassword,
};