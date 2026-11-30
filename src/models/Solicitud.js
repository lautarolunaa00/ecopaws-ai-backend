import mongoose from "mongoose";

const solicitudSchema = new mongoose.Schema(
  {
    // TODO: definir campos del modelo
  },
  { timestamps: true }
);

export default mongoose.model("Solicitud", solicitudSchema);
