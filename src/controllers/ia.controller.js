import { pendiente, errorServidor } from "../utils/respuestas.js";

// TODO: con las respuestas del test y las mascotas disponibles, pedirle a Gemini la más compatible y su motivo
const quizCompatibilidad = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: generar con Gemini la historia y descripción de una mascota según sus rasgos
const generarHistoriaMascota = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

export { quizCompatibilidad, generarHistoriaMascota };
