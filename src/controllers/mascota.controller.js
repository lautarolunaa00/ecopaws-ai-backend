import { pendiente, errorServidor } from "../utils/respuestas.js";
import Mascota from "../models/Mascota.js";

// TODO: listar con filtros (especie, tamanio, nivelEnergia, aptoNinos, estado) y paginación
const obtenerMascotas = async (req, res) => {
  try {
    const { page = 1, limit = 6 } = req.query;

    const pagina = Number(page);
    const limite = Number(limit);

    if (!Number.isInteger(pagina) || pagina < 1) {
      return res.status(400).json({
        ok: false,
        message: "La página debe ser un número entero positivo",
      });
    }
    //El isInteger es para que si o si sea un num entero
    if (!Number.isInteger(limite) || limite < 1 || limite > 50) {
      return res.status(400).json({
        ok: false,
        message: "El límite debe ser un número entero entre 1 y 50",
      });
    }

    const skip = (pagina - 1) * limite;

    const mascotas = await Mascota.find({});
    const totalMascotas = await Mascota.countDocuments({});
    const totalPaginas = Math.ceil(totalMascotas / limite);

    return res.status(200).json({
      ok: true,
      message: "Mascotas encontradas",
      mascotas,
      pagina,
      limite,
      totalMascotas,
      totalPaginas,
    });
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: devolver la mascota con ficha médica y datos del refugio
const obtenerMascotaPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const mascota = await Mascota.findById(id);

    if (!mascota) {
      return res.status(404).json({
        ok: false,
        message: "No se encontró la mascota",
      });
    }
    return res.status(200).json({
      ok: true,
      message: "Mascota encontrada",
      mascota,
    });
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: subir req.imagenes a Cloudinary y asignar refugio = req.usuario._id
const crearMascota = async (req, res) => {
  try {
    const {
      name,
      species,
      sex,
      age,
      size,
      energyLevel,
      goodWithKids,
      status,
      description,
      story,
      medicalRecord,
    } = req.body;

    const shelter = req.usuario._id;

    const mascota = new Mascota({
      name,
      species,
      sex,
      age,
      size,
      energyLevel,
      goodWithKids,
      status,
      description,
      story,
      medicalRecord,
      shelter,
    });

    await mascota.save();

    return res.status(201).json({
      ok: true,
      message: "Mascota guardada!",
      mascota,
    });
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: actualizar solo si la mascota es del refugio del usuario (admin puede todo)
const actualizarMascota = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      species,
      sex,
      age,
      size,
      energyLevel,
      goodWithKids,
      status,
      description,
      story,
      medicalRecord,
    } = req.body;

    const mascotaActualizada = await Mascota.findByIdAndUpdate(
      id,
      {
        name,
        species,
        sex,
        age,
        size,
        energyLevel,
        goodWithKids,
        status,
        description,
        story,
        medicalRecord,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!mascotaActualizada) {
      return res.status(404).json({
        ok: false,
        message: "No se encontró la mascota",
      });
    }

    return res.status(200).json({
      ok: true,
      message: "Mascota actualizada",
      mascotaActualizada,
    });
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: eliminar la mascota y sus imágenes de Cloudinary (mismo control de pertenencia)
const eliminarMascota = async (req, res) => {
  try {
    const { id } = req.params;

    const mascotaEliminada = await Mascota.findByIdAndDelete(id);

    if (!mascotaEliminada) {
      return res.status(404).json({
        ok: false,
        message: "No se encontró la mascota",
      });
    }
    return res.status(200).json({
      ok: true,
      message: "Masscota eliminada",
      mascotaEliminada,
    });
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
