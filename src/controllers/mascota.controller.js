import { errorServidor } from "../utils/respuestas.js";
import Mascota from "../models/Mascota.js";
import Solicitud from "../models/Solicitud.js";

// Lista mascotas con filtros opcionales y paginación
const obtenerMascotas = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      species,
      size,
      energyLevel,
      goodWithKids,
      status,
    } = req.query;

    const pagina = Number(page);

    const limite = Number(limit);

    const skip = (pagina - 1) * limite;

    const filtros = {};

    if (species) {
      filtros.species = species;
    }

    if (size) {
      filtros.size = size;
    }

    if (energyLevel) {
      filtros.energyLevel = energyLevel;
    }

    if (status) {
      filtros.status = status;
    }

    if (goodWithKids !== undefined) {
      filtros.goodWithKids = goodWithKids === "true";
    }

    const mascotas = await Mascota.find(filtros)
      .sort({ _id: 1 })
      .skip(skip)
      .limit(limite);

    const totalMascotas = await Mascota.countDocuments(filtros);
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

// Devuelve una mascota por ID junto con el nombre del refugio
const obtenerMascotaPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const mascota = await Mascota.findById(id).populate("shelter", "name");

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

// Crea una mascota asignando como refugio al admin autenticado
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
      images,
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
      images,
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

// Actualiza los datos de una mascota existente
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
      images,
      medicalRecord,
    } = req.body;

    const data = {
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
      images,
    };

    if (medicalRecord) {
      if (medicalRecord.vaccinated !== undefined) {
        data["medicalRecord.vaccinated"] = medicalRecord.vaccinated;
      }

      if (medicalRecord.neutered !== undefined) {
        data["medicalRecord.neutered"] = medicalRecord.neutered;
      }

      if (medicalRecord.dewormed !== undefined) {
        data["medicalRecord.dewormed"] = medicalRecord.dewormed;
      }

      if (medicalRecord.notes !== undefined) {
        data["medicalRecord.notes"] = medicalRecord.notes;
      }
    }

    const mascotaActualizada = await Mascota.findByIdAndUpdate(id, data, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!mascotaActualizada) {
      return res.status(404).json({
        ok: false,
        message: "No se encontró la mascota",
      });
    }

    return res.status(200).json({
      ok: true,
      message: "Mascota actualizada",
      mascota: mascotaActualizada,
      mascotaActualizada,
    });
  } catch (error) {
    return errorServidor(res, error);
  }
};

// Elimina una mascota solo si no tiene solicitudes asociadas
// TODO: eliminar también sus imágenes de Cloudinary por publicId
const eliminarMascota = async (req, res) => {
  try {
    const { id } = req.params;
    const solicitudExistente = await Solicitud.findOne({
      mascotaId: id,
    });

    if (solicitudExistente) {
      return res.status(409).json({
        ok: false,
        message:
          "No se puede eliminar una mascota que tiene solicitudes asociadas",
      });
    }

    const mascotaEliminada = await Mascota.findByIdAndDelete(id);

    if (!mascotaEliminada) {
      return res.status(404).json({
        ok: false,
        message: "No se encontró la mascota",
      });
    }
    return res.status(200).json({
      ok: true,
      message: "Mascota eliminada",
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

export const autocompletarMascotas = async (req, res) => {
  try {
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    if (q.length < 2) {
      return res.status(200).json([]);
    }

    const busquedaSegura = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const resultados = await Mascota.find({
      status: { $ne: "adoptada" },
      $or: [
        { name: { $regex: busquedaSegura, $options: "i" } },
        { species: { $regex: busquedaSegura, $options: "i" } },
      ],
    })
      .select("_id name species")
      .limit(6)
      .lean();

    return res.status(200).json(resultados);
  } catch (error) {
    return errorServidor(res, error);
  }
};

