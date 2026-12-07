export const registroValidacion = []; // TODO: agregar validaciones



export const verificarEmailValidacion = []; // TODO: agregar validaciones

export const reenviarCodigoValidacion = []; // TODO: agregar validaciones
import { check } from "express-validator";

export const loginValidacion =  [
  check("email").trim()
  .notEmpty().withMessage("El email es obligatorio")
  .isEmail().withMessage("El email no es válido")
  .normalizeEmail(),
  check("password").notEmpty().withMessage("La contraseña es obligatoria"),
  
];