import { check } from "express-validator";

// Validaciones para crear una donación
export const crearDonacionValidacion = [
  // Validar monto
  check("monto")
    .notEmpty()
    .withMessage("El monto es obligatorio")
    .isFloat({ min: 1 })
    .withMessage("El monto debe ser un número mayor a cero")
    .toFloat(),

  // Validar tipo de donación
  check("tipo")
    .trim()
    .notEmpty()
    .withMessage("El tipo de donación es obligatorio")
    .isIn(["unica", "mensual"])
    .withMessage("El tipo debe ser unica o mensual"),

  // Validar nombre (opcional)
  check("donanteNombre")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 100 })
    .withMessage("El nombre no puede superar los 100 caracteres"),

  // Validar correo
  check("donanteEmail")
    .if((value, { req }) =>
      req.body.tipo === "mensual" || Boolean(value?.trim())
    )
    .trim()
    .notEmpty()
    .withMessage("El correo es obligatorio para donaciones mensuales")
    .isEmail()
    .withMessage("El correo electrónico no es válido")
    .normalizeEmail(),
];