import dns from "node:dns";
import mongoose from "mongoose";

// Evita fallos de SRV de MongoDB Atlas en algunas redes
dns.setServers(["1.1.1.1", "1.0.0.1"]);

export const conectarDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Base de datos conectada");
  } catch (error) {
    // Sin base de datos la API no sirve: corta el arranque
    console.error("Error de conexión a la base de datos:", error.message);
    process.exit(1);
  }
};
