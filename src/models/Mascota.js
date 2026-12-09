import { Schema, model } from "mongoose";

const MascotaSchema = new Schema(
  {
    // 1. Datos básicos
    name: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      trim: true,
    },
    species: {
      type: String,
      enum: ["perro", "gato", "otro"],
      required: [true, "La especie es obligatoria"],
    },
    sex: {
      type: String,
      enum: ["macho", "hembra"],
      required: [true, "El sexo es obligatorio"],
    },
    age: {
      type: String, // texto libre, ej: "2 años" o "6 meses"
      trim: true,
    },
    size: {
      type: String,
      enum: ["chico", "mediano", "grande"],
      required: [true, "El tamaño es obligatorio"],
    },

    // 2. Campos que usa el Quiz de Compatibilidad con IA
    energyLevel: {
      type: String,
      enum: ["baja", "media", "alta"],
      default: "media",
    },
    goodWithKids: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ["disponible", "en_transito", "adoptada"],
      default: "disponible",
    },

    // 3. Textos de la publicación (los puede generar el Redactor asistido de IA)
    description: { type: String, trim: true },
    story: { type: String, trim: true },

    // 4. Fotos en Cloudinary: url para mostrarla y publicId para poder borrarla
    images: [
      {
        url: String,
        publicId: String,
      },
    ],

    // 5. Ficha médica
    medicalRecord: {
      vaccinated: { type: Boolean, default: false },
      neutered: { type: Boolean, default: false },
      dewormed: { type: Boolean, default: false },
      notes: { type: String, trim: true },
    },

    // 6. Admin del refugio que publicó la mascota
    shelter: {
      type: Schema.Types.ObjectId,
      ref: "Usuario",
      required: [true, "El refugio es obligatorio"],
    },
  },
  { timestamps: true }
);

export default model("Mascota", MascotaSchema);

