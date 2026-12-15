
import { Buffer } from 'node:buffer';

// 1. Parsear archivos
export const parsearArchivos = async (req, res, next) => {
  try {
    
    next();

  } catch (error) {
    return res.status(400).json({
      ok: false,
      message: 'Error al procesar los archivos',
    });
  }
};


// 2. Validar imágenes
export const validarImagenes = (req, res, next) => {
  const formatosPermitidos = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
  ];

  if (!req.imagenes || req.imagenes.length === 0) {
    return res.status(400).json({
      ok: false,
      message: 'No se enviaron imágenes',
    });
  }

  if (req.imagenes.length > 5) {
    return res.status(400).json({
      ok: false,
      message: 'Solo se permiten 5 imágenes',
    });
  }

  const formatoInvalido = req.imagenes.some(
    imagen => !formatosPermitidos.includes(imagen.mimetype)
  );

  if (formatoInvalido) {
    return res.status(400).json({
      ok: false,
      message: 'Formato de imagen no permitido',
    });
  }

  next();
};

