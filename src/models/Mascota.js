import mongoose from "mongoose";

const mascotaSchema = new mongoose.Schema(
  {
    // TODO: definir campos del modelo
  },
  { timestamps: true }
);

export default mongoose.model("Mascota", mascotaSchema);
