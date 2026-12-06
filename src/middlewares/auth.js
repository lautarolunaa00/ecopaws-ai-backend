// TODO: leer el token de la cookie, verificarlo y cargar req.usuario

import Usuario from "../models/Usuario.js";
import { verificarToken } from "../utils/jwt.js";

export const autenticar = async (req, res, next) => {
  try {
    const token = req.cookies?.token;   

    if (!token) {
      return res.status(401).json({
        ok: false,
        message: "La autenticación es requerida. Por favor, envíe un token válido iniciando sesión.",    
      });
    }

    const decoded = verificarToken(token);

    const usuario = await Usuario.findById(decoded.usuarioId).select("-password");
    
    if (!usuario) {
        return res.status(401).json({
            ok: false,
            message: "Usuario no encontrado.",
        });
    }

    req.usuario = usuario;
    next();
  } catch (error) {
    return res.status(500).json({
      ok: false,
        message: error.message 
    });
  }
};