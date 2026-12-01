import { Router } from "express";
import {
  crearSolicitud,
  obtenerMisSolicitudes,
  obtenerSolicitudesRefugio,
  revisarSolicitud,
} from "../controllers/solicitud.controller.js";
import {
  crearSolicitudValidacion,
  revisarSolicitudValidacion,
} from "../validators/solicitud.validator.js";
import { validar } from "../middlewares/validar.middleware.js";
import { autenticar } from "../middlewares/auth.middleware.js";
import { autorizarRoles } from "../middlewares/rol.middleware.js";

const rutas = Router();

rutas.use(autenticar);

rutas.post(
  "/",
  autorizarRoles("usuario"),
  crearSolicitudValidacion,
  validar,
  crearSolicitud
);
rutas.get("/mias", autorizarRoles("usuario"), obtenerMisSolicitudes);
rutas.get(
  "/refugio",
  autorizarRoles("admin"),
  obtenerSolicitudesRefugio
);
rutas.patch(
  "/:id/revision",
  autorizarRoles("admin"),
  revisarSolicitudValidacion,
  validar,
  revisarSolicitud
);

export default rutas;
