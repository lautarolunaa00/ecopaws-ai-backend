import { pendiente, errorServidor } from "../utils/respuestas.js";

// TODO: listar con filtros (especie, tamanio, nivelEnergia, aptoNinos, estado) y paginación
const obtenerMascotas = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: devolver la mascota con ficha médica y datos del refugio
const obtenerMascotaPorId = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: subir req.imagenes a Cloudinary y asignar refugio = req.usuario._id
const crearMascota = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: actualizar solo si la mascota es del refugio del usuario (admin puede todo)
const actualizarMascota = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: eliminar la mascota y sus imágenes de Cloudinary (mismo control de pertenencia)
const eliminarMascota = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

export {
  obtenerMascotas,
  obtenerMascotaPorId,
  crearMascota,
  actualizarMascota,
  eliminarMascota,
};
