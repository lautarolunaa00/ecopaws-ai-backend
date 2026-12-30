import { Router } from "express";
import {
  quizCompatibilidad,
  generarHistoriaMascota,
} from "../controllers/ia.controller.js";
import {
  quizCompatibilidadValidacion,
  historiaMascotaValidacion,
} from "../validators/ia.validator.js";
import { validar } from "../middlewares/validar.js";
import { autenticar } from "../middlewares/auth.js";
import { autorizarRoles } from "../middlewares/rol.js";
import { ROLES } from "../config/roles.js";

const rutas = Router();

// Pública
rutas.post(
  "/quiz-compatibilidad",
  quizCompatibilidadValidacion,
  validar,
  quizCompatibilidad
);

// Privada (admin)
rutas.post(
  "/historia-mascota",
  autenticar,
  autorizarRoles(ROLES.ADMIN),
  historiaMascotaValidacion,
  validar,
  generarHistoriaMascota
);

export default rutas;
