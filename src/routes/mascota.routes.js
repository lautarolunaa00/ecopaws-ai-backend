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
  handleValidationErrors,
} from "../validators/mascota.validator.js";
import { validar } from "../middlewares/validar.js";
import { autenticar } from "../middlewares/auth.js";
import { autorizarRoles } from "../middlewares/rol.js";
import { cargarImagenes } from "../middlewares/upload.js";

const rutas = Router();

// Públicas
rutas.get("/", obtenerMascotas);
rutas.get("/:id", mascotaIdValidacion(), handleValidationErrors, obtenerMascotaPorId);

// Solo admin
rutas.post(
  "/",
  autenticar,
  autorizarRoles("admin"),
  cargarImagenes,
  crearMascotaValidacion(),
  handleValidationErrors,
  crearMascota
);
rutas.put(
  "/:id",
  autenticar,
  autorizarRoles("admin"),
  mascotaIdValidacion(),
  actualizarMascotaValidacion(),
  handleValidationErrors,
  actualizarMascota
);
rutas.delete(
  "/:id",
  autenticar,
  autorizarRoles("admin"),
  mascotaIdValidacion(),
  handleValidationErrors,
  eliminarMascota
);

export default rutas;
