import { Router } from "express";
import { subirImagen } from "../controllers/cloudinary.controller.js";
import { cargarImagenes } from "../middlewares/upload.js";
import { autenticar } from "../middlewares/auth.js";
import { autorizarRoles } from "../middlewares/rol.js";
import { ROLES } from "../config/roles.js";

const router = Router();

// Solo admin: sube la foto a Cloudinary y devuelve la URL
router.post("/", autenticar, autorizarRoles(ROLES.ADMIN), cargarImagenes, subirImagen);

export default router;
