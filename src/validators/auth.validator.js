
import { check } from "express-validator";

export const registroValidacion = [
  check("name")
    .trim()
    .notEmpty()
    .withMessage("El nombre es obligatorio"),

  check("phone")
    .trim()
    .notEmpty()
    .withMessage("El teléfono es obligatorio"),

  check("email")
    .trim()
    .notEmpty()
    .withMessage("El email es obligatorio")
    .isEmail()
    .withMessage("El email no es válido")
    .normalizeEmail(),

  check("password")
    .notEmpty()
    .withMessage("La contraseña es obligatoria")
    .isLength({ min: 8 })
    .withMessage("La contraseña debe tener al menos 8 caracteres"),
];

export const verificarEmailValidacion = []; // Trabajo de compañeros

export const reenviarCodigoValidacion = [
  check("email")
    .trim()
    .notEmpty()
    .withMessage("El email es obligatorio")
    .isEmail()
    .withMessage("El email no es válido")
    .normalizeEmail(),
];

export const loginValidacion = [
  check("email")
    .trim()
    .notEmpty()
    .withMessage("El email es obligatorio")
    .isEmail()
    .withMessage("El email no es válido")
    .normalizeEmail(),

  check("password")
    .notEmpty()
    .withMessage("La contraseña es obligatoria"),
];
