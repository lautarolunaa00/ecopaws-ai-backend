import Usuario from "../models/Usuario.js";
import { verificarToken } from "../utils/jwt.js";

export const autenticar = async (req, res, next) => {
  try {
      
    const headerToken = req.headers.authorization?.split(" ")[1];
    const token = req.cookies?.token || headerToken;

    if (!token) {
      return res.status(401).json({
        ok: false,
        message: "La autenticación es requerida. Por favor, envíe un token válido iniciando sesión.",    
       
      });
    }

    const decoded = verificarToken(token);

    const usuario = await Usuario.findById(decoded.usuarioId).select(
      "-password -verificationCode -verificationCodeExpires",
    );

    if (!usuario) {
      return res.status(401).json({
        ok: false,
        message: "Usuario no encontrado",
      });
    }

    req.usuario = usuario;

    next();
  }catch (error) {
    if (
      error.name === "TokenExpiredError" ||
      error.name === "JsonWebTokenError"
    ) {
      return res.status(401).json({
        ok: false,
        message: "Token inválido o expirado",
      });
    }

    return res.status(500).json({
      ok: false,
      message: "Error interno del servidor",
    });
  }
};
