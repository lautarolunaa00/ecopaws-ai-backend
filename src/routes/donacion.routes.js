import { Router } from "express";

import {
  crearDonacion,
  webhookMercadoPago,
  obtenerMisDonaciones,
  obtenerEstadoDonacion
} from "../controllers/donacion.controller.js";

import { autenticar } from "../middlewares/auth.js";
import { validar } from "../middlewares/validar.js";
import { crearDonacionValidacion } from "../validators/donacion.validator.js";

const rutas = Router();


rutas.post("/", crearDonacionValidacion, validar, crearDonacion);


rutas.post("/webhook", webhookMercadoPago);

// Historial de donaciones del usuario autenticado
rutas.get("/mias", autenticar, obtenerMisDonaciones);


// Consultar estado de una donación
rutas.get("/:id", obtenerEstadoDonacion);
export default rutas;