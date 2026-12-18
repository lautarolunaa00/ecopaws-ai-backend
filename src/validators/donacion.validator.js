import { check } from "express-validator";

// Validaciones para crear una donación única
export const crearDonacionValidacion = [
  check("monto")
    .notEmpty()
    .withMessage("El monto es obligatorio")
    .isFloat({ min: 1 })
    .withMessage("El monto debe ser un número mayor a cero")
    .toFloat(),

  check("tipo")
    .optional()
    .equals("unica")
    .withMessage("Actualmente solo se permiten donaciones únicas"),

  check("donanteNombre")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 100 })
    .withMessage("El nombre no puede superar los 100 caracteres"),

  check("donanteEmail")
    .optional({ checkFalsy: true })
    .trim()
    .isEmail()
    .withMessage("El correo electrónico no es válido")
    .normalizeEmail(),
];