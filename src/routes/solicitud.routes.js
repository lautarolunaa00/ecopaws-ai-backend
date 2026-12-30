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
import { ROLES } from "../config/roles.js";

const rutas = Router();

rutas.use(autenticar);

rutas.post(
  "/",
  autorizarRoles(ROLES.USUARIO),
  crearSolicitudValidacion,
  crearSolicitud
);
rutas.get("/mias", autorizarRoles(ROLES.USUARIO), obtenerMisSolicitudes);
rutas.get(
  "/",
  autorizarRoles(ROLES.ADMIN),
  obtenerSolicitudesRefugio
);
rutas.get(
  "/refugio",
  autorizarRoles(ROLES.ADMIN),
  obtenerSolicitudesRefugio
);
rutas.patch(
  "/:id/revision",
  autorizarRoles(ROLES.ADMIN),
  revisarSolicitudValidacion,
  revisarSolicitud
);
rutas.delete(
  "/:id",
  autorizarRoles(ROLES.ADMIN),
  eliminarSolicitudValidacion,
  eliminarSolicitud
);

export default rutas;
