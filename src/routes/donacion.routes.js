import { Router } from "express";
import {
  crearDonacion,
  webhookMercadoPago,
  obtenerMisDonaciones,
} from "../controllers/donacion.controller.js";
import { autenticar } from "../middlewares/auth.middleware.js";

const rutas = Router();

// TODO: autenticación opcional (donaciones anónimas) y validar monto y refugio
rutas.post("/", crearDonacion);

// Webhook público: MercadoPago no envía cookies
rutas.post("/webhook", webhookMercadoPago);

rutas.get("/mias", autenticar, obtenerMisDonaciones);

export default rutas;
