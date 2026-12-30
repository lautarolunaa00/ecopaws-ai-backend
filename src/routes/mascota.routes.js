import { Router } from "express";
import {
  obtenerMascotas,
  obtenerMascotaPorId,
  crearMascota,
  actualizarMascota,
  eliminarMascota,
  autocompletarMascotas,
} from "../controllers/mascota.controller.js";
import {
  crearMascotaValidacion,
  actualizarMascotaValidacion,
  mascotaIdValidacion,
  handleValidationErrors,
  listarMascotasValidacion,
} from "../validators/mascota.validator.js";
import { autenticar } from "../middlewares/auth.js";
import { autorizarRoles } from "../middlewares/rol.js";
import { ROLES } from "../config/roles.js";

const rutas = Router();

// Públicas
rutas.get(
  "/",
  listarMascotasValidacion(),
  handleValidationErrors,
  obtenerMascotas,
);
rutas.get("/autocompletar", autocompletarMascotas);

rutas.get(
  "/:id",
  mascotaIdValidacion(),
  handleValidationErrors,
  obtenerMascotaPorId,
);

// Solo admin
rutas.post(
  "/",
  autenticar,
  autorizarRoles(ROLES.ADMIN),
  crearMascotaValidacion(),
  handleValidationErrors,
  crearMascota,
);
rutas.put(
  "/:id",
  autenticar,
  autorizarRoles(ROLES.ADMIN),
  mascotaIdValidacion(),
  actualizarMascotaValidacion(),
  handleValidationErrors,
  actualizarMascota,
);
rutas.delete(
  "/:id",
  autenticar,
  autorizarRoles(ROLES.ADMIN),
  mascotaIdValidacion(),
  handleValidationErrors,
  eliminarMascota,
);

export default rutas;

