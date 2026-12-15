import mongoose from "mongoose";

const donacionSchema = new mongoose.Schema(
  {
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      default: null,
    },

    monto: {
      type: Number,
      required: true,
      min: [1, "El monto debe ser mayor a cero"],
    },

    moneda: {
      type: String,
      default: "ARS",
    },

    estado: {
      type: String,
      enum: ["pendiente", "aprobada", "rechazada"],
      default: "pendiente",
    },

    estadoCreacionPago: {
      type: String,
      enum: ["pendiente", "exitoso", "error"],
      default: "pendiente",
    },

    errorCreacionPago: {
      mensaje: {
        type: String,
        default: null,
      },
      fecha: {
        type: Date,
        default: null,
      },
    },

    tipo: {
      type: String,
      enum: ["unica", "mensual"],
      required: true,
    },

    mpPreferenceId: {
      type: String,
      default: null,
    },

    mpPaymentId: {
      type: String,
      default: null,
    },

    mpSubscriptionId: {
      type: String,
      default: null,
    },

    donanteNombre: {
      type: String,
      trim: true,
      default: null,
    },

    donanteEmail: {
      type: String,
      lowercase: true,
      trim: true,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Donacion", donacionSchema);