import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema(
  {
    // TODO: definir campos del modelo
  },
  { timestamps: true }
);

export default mongoose.model("Usuario", usuarioSchema);
