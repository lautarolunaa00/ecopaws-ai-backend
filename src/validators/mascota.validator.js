import { validationResult, check, query } from "express-validator";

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

// 0. Validar ID de mascota
export const mascotaIdValidacion = () => [
  check("id").isMongoId().withMessage("El ID de la mascota no es válido"),
];

const REGEX_EDAD_MASCOTA = /^(?:1\s+año|(?:[2-9]|1[0-9]|20)\s+años|1\s+mes|(?:[2-9]|1[01])\s+meses)$/i;

// 1. Validación para CREAR una mascota (POST)
export const crearMascotaValidacion = () => [
  // Datos básicos (obligatorios)
  check("name")
    .trim()
    .notEmpty()
    .withMessage("El nombre es obligatorio")
    .isString()
    .withMessage("El nombre debe ser un texto")
    .isLength({ min: 2, max: 50 })
    .withMessage("El nombre debe tener entre 2 y 50 caracteres"),

  check("species")
    .notEmpty()
    .withMessage("La especie es obligatoria")
    .isIn(["perro", "gato", "otro"])
    .withMessage("La especie debe ser: perro, gato u otro"),

  check("sex")
    .notEmpty()
    .withMessage("El sexo es obligatorio")
    .isIn(["macho", "hembra"])
    .withMessage("El sexo debe ser: macho o hembra"),

  check("size")
    .notEmpty()
    .withMessage("El tamaño es obligatorio")
    .isIn(["chico", "mediano", "grande"])
    .withMessage("El tamaño debe ser: chico, mediano o grande"),

  // Datos opcionales básicos y de IA
  check("age")
    .optional()
    .trim()
    .isString()
    .withMessage("La edad debe ser un texto (ej: '2 años')")
    .matches(REGEX_EDAD_MASCOTA)
    .withMessage("La edad debe ser entre 1 y 20 años o entre 1 y 11 meses"),

  check("energyLevel")
    .optional()
    .isIn(["baja", "media", "alta"])
    .withMessage("El nivel de energía debe ser: baja, media o alta"),

  check("goodWithKids")
    .optional()
    .isBoolean()
    .withMessage("goodWithKids debe ser verdadero o falso (booleano)"),

  check("status")
    .optional()
    .isIn(["disponible", "en_transito", "adoptada"])
    .withMessage("El estado debe ser: disponible, en_transito o adoptada"),

  // Textos de la publicación
  check("description")
    .optional()
    .trim()
    .isString()
    .withMessage("La descripción debe ser un texto")
    .isLength({ max: 600 })
    .withMessage("La descripción no puede superar los 600 caracteres"),

  check("story")
    .optional()
    .trim()
    .isString()
    .withMessage("La historia debe ser un texto")
    .isLength({ max: 2000 })
    .withMessage("La historia no puede superar los 2000 caracteres"),

  // Ficha médica (objeto anidado)
  check("medicalRecord.vaccinated")
    .optional()
    .isBoolean()
    .withMessage("vaccinated debe ser booleano"),

  check("medicalRecord.neutered")
    .optional()
    .isBoolean()
    .withMessage("neutered debe ser booleano"),

  check("medicalRecord.dewormed")
    .optional()
    .isBoolean()
    .withMessage("dewormed debe ser booleano"),

  check("medicalRecord.notes")
    .optional()
    .trim()
    .isString()
    .withMessage("Las notas médicas deben ser un texto")
    .isLength({ max: 300 })
    .withMessage("Las notas médicas no pueden superar los 300 caracteres"),
];

// 2. Validación para ACTUALIZAR una mascota (PUT / PATCH)
export const actualizarMascotaValidacion = () => [
  check("name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("El nombre no puede estar vacío")
    .isLength({ min: 2, max: 50 })
    .withMessage("El nombre debe tener entre 2 y 50 caracteres"),

  check("species")
    .optional()
    .isIn(["perro", "gato", "otro"])
    .withMessage("La especie debe ser: perro, gato u otro"),

  check("sex")
    .optional()
    .isIn(["macho", "hembra"])
    .withMessage("El sexo debe ser: macho o hembra"),

  check("size")
    .optional()
    .isIn(["chico", "mediano", "grande"])
    .withMessage("El tamaño debe ser: chico, mediano o grande"),

  check("age")
    .optional()
    .trim()
    .isString()
    .matches(REGEX_EDAD_MASCOTA)
    .withMessage("La edad debe ser entre 1 y 20 años o entre 1 y 11 meses"),

  check("energyLevel")
    .optional()
    .isIn(["baja", "media", "alta"])
    .withMessage("El nivel de energía debe ser: baja, media o alta"),

  check("goodWithKids")
    .optional()
    .isBoolean()
    .withMessage("goodWithKids debe ser booleano"),

  check("status")
    .optional()
    .isIn(["disponible", "en_transito", "adoptada"])
    .withMessage("El estado debe ser: disponible, en_transito o adoptada"),

  check("description")
    .optional()
    .trim()
    .isString()
    .isLength({ max: 600 })
    .withMessage("La descripción no puede superar los 600 caracteres"),
  check("story")
    .optional()
    .trim()
    .isString()
    .isLength({ max: 2000 })
    .withMessage("La historia no puede superar los 2000 caracteres"),

  check("medicalRecord.vaccinated").optional().isBoolean(),
  check("medicalRecord.neutered").optional().isBoolean(),
  check("medicalRecord.dewormed").optional().isBoolean(),
  check("medicalRecord.notes")
    .optional()
    .trim()
    .isString()
    .isLength({ max: 300 })
    .withMessage("Las notas médicas no pueden superar los 300 caracteres"),
];

export const listarMascotasValidacion = () => [
  query("species")
    .optional()
    .isString()
    .bail()
    .isIn(["perro", "gato", "otro"])
    .withMessage("La especie no es válida"),

  query("size")
    .optional()
    .isString()
    .bail()
    .isIn(["chico", "mediano", "grande"])
    .withMessage("El tamaño no es válido"),

  query("energyLevel")
    .optional()
    .isString()
    .bail()
    .isIn(["baja", "media", "alta"])
    .withMessage("El nivel de energía no es válido"),

  query("status")
    .optional()
    .isString()
    .bail()
    .isIn(["disponible", "en_transito", "adoptada"])
    .withMessage("El status no es válido"),

  query("goodWithKids")
    .optional()
    .isString()
    .bail()
    .isIn(["true", "false"])
    .withMessage("El valor debe ser true o false"),

  query("page")
    .optional()
    .isString()
    .bail()
    .isInt({ min: 1, max: 100000 })
    .withMessage("La página debe ser un número entero entre 1 y 100000"),

  query("limit")
    .optional()
    .isString()
    .bail()
    .isInt({ min: 1, max: 50 })
    .withMessage("El límite debe ser un número entero entre 1 y 50"),
];
