import { Router } from 'express';

import { subirImagen } from '../controllers/cloudinary.controller.js';
import { cargarImagenes } from '../middlewares/upload.js';

import { verificarToken } from "../utils/jwt.js";


const router = Router();

// Subir imágenes de una mascota (solo administrador)
router.post(
  '/:id',
  verificarToken ,
  
  cargarImagenes,
  subirImagen
);

export default router;