import { Router } from "express";
import {
  obtenerMascotas,
  obtenerMascotaPorId,
  crearMascota,
  actualizarMascota,
  eliminarMascota,
} from "../controllers/mascota.controller.js";
import {
  crearMascotaValidacion,
  actualizarMascotaValidacion,
  mascotaIdValidacion,
} from "../validators/mascota.validator.js";
import { validar } from "../middlewares/validar.middleware.js";
import { autenticar } from "../middlewares/auth.middleware.js";
import { autorizarRoles } from "../middlewares/rol.middleware.js";
import { cargarImagenes } from "../middlewares/upload.middleware.js";

const rutas = Router();

// Públicas
rutas.get("/", obtenerMascotas);
rutas.get("/:id", mascotaIdValidacion, validar, obtenerMascotaPorId);

// Solo refugio y admin
rutas.post(
  "/",
  autenticar,
  autorizarRoles("refugio", "admin"),
  cargarImagenes,
  crearMascotaValidacion,
  validar,
  crearMascota
);
rutas.put(
  "/:id",
  autenticar,
  autorizarRoles("refugio", "admin"),
  mascotaIdValidacion,
  actualizarMascotaValidacion,
  validar,
  actualizarMascota
);
rutas.delete(
  "/:id",
  autenticar,
  autorizarRoles("refugio", "admin"),
  mascotaIdValidacion,
  validar,
  eliminarMascota
);

export default rutas;
