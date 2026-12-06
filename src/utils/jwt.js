// TODO: devolver las opciones de la cookie de sesión (httpOnly, secure, sameSite)


import jwt from "jsonwebtoken";

export const generarToken = (usuarioId) => {
  return 
    jwt.sign({ usuarioId }, process.env.JWT_SECRET,
  {
    expiresIn: process.env.JWT_EXPIRES,
  }
);
  };

  export const verificarToken = (token) => {
    try {
      return jwt.verify(token, process.env.JWT_EXPIRES); 
    } catch (error) {
      throw new Error("Token inválido o expirado");
    }
  };