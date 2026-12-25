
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

export const verificarEmailValidacion = [
  check("email")
    .trim()
    .notEmpty()
    .withMessage("El email es obligatorio")
    .isEmail()
    .withMessage("El email no es válido")
    .normalizeEmail(),

  check("verificationCode")
    .trim()
    .notEmpty()
    .withMessage("El código de verificación es obligatorio"),
];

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

export const forgotPasswordValidacion = [
  check("email")
    .trim()
    .notEmpty()
    .withMessage("El email es obligatorio")
    .isEmail()
    .withMessage("El email no es válido")
    .normalizeEmail(),
];

export const resetPasswordValidacion = [
  check("email")
    .trim()
    .notEmpty()
    .withMessage("El email es obligatorio")
    .isEmail()
    .withMessage("El email no es válido")
    .normalizeEmail(),

  check("resetPasswordCode")
    .trim()
    .notEmpty()
    .withMessage("El código de recuperación es obligatorio"),

  check("password")
    .notEmpty()
    .withMessage("La nueva contraseña es obligatoria")
    .isLength({ min: 8, max: 64 })
    .withMessage("La contraseña debe tener entre 8 y 64 caracteres")
    .matches(/[A-Z]/)
    .withMessage("La contraseña debe contener al menos una mayúscula")
    .matches(/[a-z]/)
    .withMessage("La contraseña debe contener al menos una minúscula")
    .matches(/[0-9]/)
    .withMessage("La contraseña debe contener al menos un número"),
];
