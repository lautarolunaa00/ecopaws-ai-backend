import fileUpload from "express-fileupload";

const FORMATOS_PERMITIDOS = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
];

// 1. Lee el multipart/form-data en memoria (máx. 5 MB por archivo)
export const parsearArchivos = fileUpload({
  limits: { fileSize: 5 * 1024 * 1024 },
  abortOnLimit: true,
  responseOnLimit: "La imagen supera el máximo de 5 MB",
});

// 2. Valida el campo "imagenes" y lo deja en req.imagenes
export const validarImagenes = (req, res, next) => {
  const imagenes = [].concat(req.files?.imagenes || []);

  if (imagenes.length === 0) {
    return res.status(400).json({
      ok: false,
      message: "No se enviaron imágenes",
    });
  }

  if (imagenes.length > 5) {
    return res.status(400).json({
      ok: false,
      message: "Solo se permiten 5 imágenes",
    });
  }

  if (imagenes.some((imagen) => !FORMATOS_PERMITIDOS.includes(imagen.mimetype))) {
    return res.status(400).json({
      ok: false,
      message: "Formato de imagen no permitido",
    });
  }

  req.imagenes = imagenes;
  next();
};

export const cargarImagenes = [parsearArchivos, validarImagenes];
