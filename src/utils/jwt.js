// TODO: devolver las opciones de la cookie de sesión (httpOnly, secure, sameSite)

import jwt from "jsonwebtoken";
export const opcionesCookie = () => {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000,
  };
};

// TODO: firmar el JWT con { usuarioId }
export const generarToken = (usuarioId) => {
  return jwt.sign({ usuarioId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES,
  });
};

// TODO: verificar el JWT y devolver su payload
export const verificarToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};
