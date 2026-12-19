import jwt from "jsonwebtoken";

export const opcionesCookie = () => {
  const esProduccion = process.env.NODE_ENV === "production";

  return {
    httpOnly: true,
    secure: esProduccion,
    sameSite: esProduccion ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000,
  };
};

export const generarToken = (usuarioId) => {
  return jwt.sign({ usuarioId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES,
  });
};

export const verificarToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};


