import Mascota from "../models/Mascota.js";
import {
  obtenerRecomendacionCompatibilidad,
  generarHistoriaMascotaTexto,
} from "../services/ia.service.js";
import { errorServidor } from "../utils/respuestas.js";

// Test de compatibilidad (Pet Compatibility Quiz)
const quizCompatibilidad = async (req, res) => {
  try {
    // 1. Respuestas del test
    const { espacio, tiempoDisponible, presenciaNinos } = req.body;

    // 2. Filtrar en MongoDB: solo disponibles y, si hay niños, aptas para niños
    const filtro = { status: "disponible" };
    if (presenciaNinos) filtro.goodWithKids = true;

    let mascotas = await Mascota.find(filtro).limit(20).lean();

    // 3. Solo en desarrollo: si la base está vacía, usar las mascotas de prueba del body
    if (mascotas.length === 0 && process.env.NODE_ENV !== "production") {
      mascotas = req.body.mascotas || [];
    }

    // 4. Verificar que haya mascotas para recomendar
    if (mascotas.length === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: "No hay mascotas disponibles que cumplan con tu perfil",
      });
    }

    // 5. La IA elige la más compatible entre las que quedaron
    const { recomendacion, mascota } = await obtenerRecomendacionCompatibilidad(
      { espacio, tiempoDisponible, presenciaNinos },
      mascotas
    );

    return res.status(200).json({ ok: true, recomendacion, mascota });
  } catch (error) {
    console.error(error);
    return errorServidor(res, error);
  }
};

// Redactor asistido (solo admin): genera descripción e historia de una mascota
const generarHistoriaMascota = async (req, res) => {
  try {
    // 1. Los rasgos de la mascota llegan en el body (nombre, especie, edad, etc.)
    // 2. La IA redacta la descripción corta y la historia emotiva
    const { descripcion, historia } = await generarHistoriaMascotaTexto(
      req.body
    );

    return res.status(200).json({ ok: true, descripcion, historia });
  } catch (error) {
    console.error(error);
    return errorServidor(res, error);
  }
};

export { quizCompatibilidad, generarHistoriaMascota };
