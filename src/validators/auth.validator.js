import { check } from "express-validator";

export const registroValidacion = [
  check("name")
    .trim()
    .notEmpty()
    .withMessage("El nombre es obligatorio")
    .isLength({ min: 2, max: 40 })
    .withMessage("El nombre debe tener entre 2 y 40 caracteres")
    .matches(/^[\p{L}\s'-]+$/u)
    .withMessage("El nombre solo puede contener letras y espacios"),

  check("surname")
    .trim()
    .notEmpty()
    .withMessage("El apellido es obligatorio")
    .isLength({ min: 2, max: 40 })
    .withMessage("El apellido debe tener entre 2 y 40 caracteres")
    .matches(/^[\p{L}\s'-]+$/u)
    .withMessage("El apellido solo puede contener letras y espacios"),

  check("phone")
    .trim()
    .notEmpty()
    .withMessage("El teléfono es obligatorio")
    .matches(/^\d{10,15}$/)
    .withMessage("El teléfono solo puede contener números (entre 10 y 15 dígitos)"),

  check("email")
    .trim()
    .notEmpty()
    .withMessage("El email es obligatorio")
    .isLength({ max: 100 })
    .withMessage("El email no puede superar los 100 caracteres")
    .isEmail()
    .withMessage("El email no es válido")
    .normalizeEmail(),

  check("password")
  .notEmpty()
  .withMessage("La contraseña es obligatoria")
  .isLength({ min: 8, max: 64 })
  .withMessage("La contraseña debe tener entre 8 y 64 caracteres")
  .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/)
  .withMessage("La contraseña debe tener una mayúscula, una minúscula y un número"),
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
