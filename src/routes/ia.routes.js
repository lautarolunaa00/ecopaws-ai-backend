import { Router } from "express";
import {
  quizCompatibilidad,
  generarHistoriaMascota,
} from "../controllers/ia.controller.js";
import { autenticar } from "../middlewares/auth.middleware.js";
import { autorizarRoles } from "../middlewares/rol.middleware.js";

const rutas = Router();

rutas.use(autenticar);

rutas.post("/quiz-compatibilidad", quizCompatibilidad);

// Solo admin
rutas.post(
  "/historia-mascota",
  autorizarRoles("admin"),
  generarHistoriaMascota
);

export default rutas;
