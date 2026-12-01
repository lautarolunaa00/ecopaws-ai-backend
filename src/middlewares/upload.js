// TODO: leer multipart/form-data en memoria, con límite de tamaño y cantidad de archivos
export const parsearArchivos = (req, res, next) => next();

// TODO: validar campo "imagenes" (máx. 5 archivos, solo JPG/PNG/GIF/WEBP) y cargarlo en req.imagenes
export const validarImagenes = (req, res, next) => next();

export const cargarImagenes = [parsearArchivos, validarImagenes];
