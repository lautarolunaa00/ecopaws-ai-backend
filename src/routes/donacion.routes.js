import { Router } from "express";

import {
  crearDonacion,
  webhookMercadoPago,
  obtenerMisDonaciones,
} from "../controllers/donacion.controller.js";

import { autenticar } from "../middlewares/auth.js";
import { validar } from "../middlewares/validar.js";
import { crearDonacionValidacion } from "../validators/donacion.validator.js";

const rutas = Router();

// Crear donación (pública, permite donantes anónimos)
rutas.post("/", crearDonacionValidacion, validar, crearDonacion);

// Webhook público de Mercado Pago
rutas.post("/webhook", webhookMercadoPago);

// Historial de donaciones del usuario autenticado
rutas.get("/mias", autenticar, obtenerMisDonaciones);

export default rutas;