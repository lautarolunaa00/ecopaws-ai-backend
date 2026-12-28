
import { validationResult, check } from "express-validator";
import Mascota from "../models/Mascota.js";
import Solicitud from "../models/Solicitud.js";

// Middleware para manejar los errores de validación
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      ok: false,
      message: "Error de validación",
      errors: errors.mapped(),
    });
  }
  next();
};

// Validación para crear una solicitud de adopción o tránsito
export const crearSolicitudValidacion = [
  check("mascotaId")
    .notEmpty()
    .withMessage("La mascota es obligatoria")
    .isMongoId()
    .withMessage("El id de la mascota no es válido")
    .custom(async (value) => {
      const existeMascota = await Mascota.findById(value);
      if (!existeMascota) {
        throw new Error("No existe una mascota con ese id");
      }
    }),

  check("tipoSolicitud")
    .notEmpty()
    .withMessage("El tipo de solicitud es obligatorio")
    .isIn(["adopcion", "transito"])
    .withMessage("El tipo de solicitud debe ser 'adopcion' o 'transito'"),

  check("motivoAdopcion")
    .trim()
    .notEmpty()
    .withMessage("El motivo de adopción es obligatorio")
    .isLength({ min: 10 })
    .withMessage("El motivo de adopción debe tener al menos 10 caracteres"),

  check("tieneMascotas")
    .isBoolean()
    .withMessage("Debe indicar si tiene otras mascotas (true o false)"),

  check("vivienda")
    .notEmpty()
    .withMessage("El tipo de vivienda es obligatorio")
    .isIn(["casa", "departamento"])
    .withMessage("La vivienda debe ser 'casa' o 'departamento'"),

  check("patioObalcon")
    .isBoolean()
    .withMessage("Debe indicar si cuenta con patio o balcón (true o false)"),

  handleValidationErrors,
];

// Validación para revisar una solicitud (aprobar o rechazar por Admin Refugio)
export const revisarSolicitudValidacion = [
  check("id")
    .isMongoId()
    .withMessage("El id de la solicitud no es válido")
    .custom(async (id) => {
      const existeSolicitud = await Solicitud.findById(id);
      if (!existeSolicitud) {
        throw new Error("No existe una solicitud con ese id");
      }
    }),

  check("estado")
    .notEmpty()
    .withMessage("El estado es obligatorio")
    .isIn(["aprobada", "rechazada"])
    .withMessage("El estado debe ser 'aprobada' o 'rechazada'"),

  handleValidationErrors,
];

// Validación para eliminar una solicitud por ID
export const eliminarSolicitudValidacion = [
  check("id")
    .isMongoId()
    .withMessage("El id de la solicitud no es válido"),

  handleValidationErrors,
];
