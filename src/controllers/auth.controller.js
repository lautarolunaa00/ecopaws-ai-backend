import { pendiente, errorServidor } from "../utils/respuestas.js";
import Usuario from "../models/Usuario.js";
import { generarToken } from "../utils/jwt.js";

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
  
  });

} catch (error) {
  return res.status(500).json({ 
    ok: false,
    error: "Error del servidor", 
  });
}
};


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
      usuario.verificationCodeExpires = null ;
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
