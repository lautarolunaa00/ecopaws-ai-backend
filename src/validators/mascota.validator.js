
import { body, param } from "express-validator";




export const mascotaIdValidacion = [
    param("id").isMongoId().withMessage("El ID de la mascota no es válido"),    
]; 




// 1. Validación para CREAR una mascota (POST)
export const crearMascotaValidacion = [
  // Datos básicos (obligatorios)
  body("name")
    .trim()
    .notEmpty()
    .withMessage("El nombre es obligatorio")
    .isString()
    .withMessage("El nombre debe ser un texto"),

  body("species")
    .notEmpty()
    .withMessage("La especie es obligatoria")
    .isIn(["perro", "gato", "otro"])
    .withMessage("La especie debe ser: perro, gato u otro"),

  body("sex")
    .notEmpty()
    .withMessage("El sexo es obligatorio")
    .isIn(["macho", "hembra"])
    .withMessage("El sexo debe ser: macho o hembra"),

  body("size")
    .notEmpty()
    .withMessage("El tamaño es obligatorio")
    .isIn(["chico", "mediano", "grande"])
    .withMessage("El tamaño debe ser: chico, mediano o grande"),

  // Datos opcionales básicos y de IA
  body("age")
    .optional()
    .trim()
    .isString()
    .withMessage("La edad debe ser un texto (ej: '2 años')"),

  body("energyLevel")
    .optional()
    .isIn(["baja", "media", "alta"])
    .withMessage("El nivel de energía debe ser: baja, media o alta"),

  body("goodWithKids")
    .optional()
    .isBoolean()
    .withMessage("goodWithKids debe ser verdadero o falso (booleano)"),

  body("status")
    .optional()
    .isIn(["disponible", "en_transito", "adoptada"])
    .withMessage("El estado debe ser: disponible, en_transito o adoptada"),

  // Textos de la publicación
  body("description")
    .optional()
    .trim()
    .isString()
    .withMessage("La descripción debe ser un texto"),

  body("story")
    .optional()
    .trim()
    .isString()
    .withMessage("La historia debe ser un texto"),

  // Ficha médica (objeto anidado)
  body("medicalRecord.vaccinated")
    .optional()
    .isBoolean()
    .withMessage("vaccinated debe ser booleano"),

  body("medicalRecord.neutered")
    .optional()
    .isBoolean()
    .withMessage("neutered debe ser booleano"),

  body("medicalRecord.dewormed")
    .optional()
    .isBoolean()
    .withMessage("dewormed debe ser booleano"),

  body("medicalRecord.notes")
    .optional()
    .trim()
    .isString()
    .withMessage("Las notas médicas deben ser un texto"),
];

// 2. Validación para ACTUALIZAR una mascota (PUT / PATCH)
// Todos son .optional() porque el usuario puede editar solo un campo
export const actualizarMascotaValidacion = [
  

  body("name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("El nombre no puede estar vacío"),

  body("species")
    .optional()
    .isIn(["perro", "gato", "otro"])
    .withMessage("La especie debe ser: perro, gato u otro"),

  body("sex")
    .optional()
    .isIn(["macho", "hembra"])
    .withMessage("El sexo debe ser: macho o hembra"),

  body("size")
    .optional()
    .isIn(["chico", "mediano", "grande"])
    .withMessage("El tamaño debe ser: chico, mediano o grande"),

  body("age").optional().trim().isString(),

  body("energyLevel")
    .optional()
    .isIn(["baja", "media", "alta"])
    .withMessage("El nivel de energía debe ser: baja, media o alta"),

  body("goodWithKids")
    .optional()
    .isBoolean()
    .withMessage("goodWithKids debe ser booleano"),

  body("status")
    .optional()
    .isIn(["disponible", "en_transito", "adoptada"])
    .withMessage("El estado debe ser: disponible, en_transito o adoptada"),

  body("description").optional().trim().isString(),
  body("story").optional().trim().isString(),

  body("medicalRecord.vaccinated").optional().isBoolean(),
  body("medicalRecord.neutered").optional().isBoolean(),
  body("medicalRecord.dewormed").optional().isBoolean(),
  body("medicalRecord.notes").optional().trim().isString(),
];

