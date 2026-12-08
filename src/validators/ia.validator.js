import { check } from "express-validator";

export const quizCompatibilidadValidacion = [
  check("espacio")
    .trim()
    .notEmpty()
    .withMessage("El espacio del hogar es obligatorio"),
  check("tiempoDisponible")
    .trim()
    .notEmpty()
    .withMessage("El tiempo disponible es obligatorio"),
  check("presenciaNinos")
    .isBoolean()
    .withMessage("La presencia de niños debe ser true o false")
    .toBoolean(),
];

export const historiaMascotaValidacion = [
  check("nombre")
    .trim()
    .notEmpty()
    .withMessage("El nombre de la mascota es obligatorio"),
  check("especie")
    .trim()
    .notEmpty()
    .withMessage("La especie de la mascota es obligatoria"),
];
