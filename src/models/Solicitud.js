
import mongoose from "mongoose";

const solicitudSchema = new mongoose.Schema(
  {
    // 1. Referencias
    mascotaId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Mascota",
      required: [true, "La mascota es obligatoria"],
    },
    usuarioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: [true, "El usuario es obligatorio"],
    },

    // 2. Tipo y estado de la solicitud
    tipoSolicitud: {
      type: String,
      enum: ["adopcion", "transito"],
      required: [true, "El tipo de solicitud es obligatorio"],
    },
    estado: {
      type: String,
      enum: ["pendiente", "aprobada", "rechazada"],
      default: "pendiente",
    },

    // 3. Datos del formulario de adopción
    motivoAdopcion: {
      type: String,
      required: [true, "El motivo de adopción es obligatorio"],
      trim: true,
    },
    tieneMascotas: {
      type: Boolean,
      required: [true, "Debe indicar si tiene otras mascotas"],
    },
    vivienda: {
      type: String,
      enum: ["casa", "departamento"],
      required: [true, "El tipo de vivienda es obligatorio"],
    },
    patioObalcon: {
      type: Boolean,
      required: [true, "Debe indicar si cuenta con patio o balcón"],
    },

    // 4. Fecha de creación
    fechaCreacion: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Solicitud", solicitudSchema);