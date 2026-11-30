import mongoose from "mongoose";

const donacionSchema = new mongoose.Schema(
  {
    // TODO: definir campos del modelo
  },
  { timestamps: true }
);

export default mongoose.model("Donacion", donacionSchema);
