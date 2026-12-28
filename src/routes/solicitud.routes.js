import { Router } from "express";
import {
  crearSolicitud,
  obtenerMisSolicitudes,
  obtenerSolicitudesRefugio,
  revisarSolicitud,
  eliminarSolicitud,
} from "../controllers/solicitud.controller.js";
import {
  crearSolicitudValidacion,
  revisarSolicitudValidacion,
  eliminarSolicitudValidacion,
} from "../validators/solicitud.validator.js";
import { autenticar } from "../middlewares/auth.js";
import { autorizarRoles } from "../middlewares/rol.js";

const rutas = Router();

rutas.use(autenticar);

rutas.post(
  "/",
  autorizarRoles("usuario"),
  crearSolicitudValidacion,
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
  revisarSolicitud
);
rutas.delete(
  "/:id",
  autorizarRoles("admin"),
  eliminarSolicitudValidacion,
  eliminarSolicitud
);

export default rutas;
