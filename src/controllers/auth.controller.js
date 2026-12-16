import { pendiente, errorServidor } from "../utils/respuestas.js";
import Usuario from "../models/Usuario.js";
import { generarToken } from "../utils/jwt.js";
import { enviarCorreoVerificacion } from "../config/mailer.js";

//crear usuario, generar código de verificación y enviarlo por mail
const registrar = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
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

// generar un código nuevo y reenviar el mail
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

// devolver req.usuario
const obtenerPerfil = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// Valida credenciales, verifica cuenta activa y guarda el JWT en cookie httpOnly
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

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24, // 1 día
    };

    res.cookie("token", token, cookieOptions);



return res.status(200).json({
  ok: true,
  message: "Inicio de sesión exitoso!!",
  token,
  usuario: {
    _id: usuario._id,
    name: usuario.name,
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

// Valida el código de verificación y activa la cuenta del usuario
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

// Limpia la cookie de sesión
const cerrarSesion = async (req, res) => {
  try {
    res.clearCookie("token");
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

export {
  registrar,
  iniciarSesion,
  cerrarSesion,
  verificarEmail,
  reenviarCodigo,
  obtenerPerfil,
  login,
  verificarCuentaEmail,
};
