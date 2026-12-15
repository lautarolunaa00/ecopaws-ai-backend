import { validationResult, check } from "express-validator";

export const validar = (req, res, next) => {
  console.log("probar validaciones de mascota");
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      ok: false,
      message: "Error de validación",
      errors: errors.mapped()
    });
  }
  next();
};


