import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { conectarDB } from "./src/config/db.js";
import authRutas from "./src/routes/auth.routes.js";
import mascotaRutas from "./src/routes/mascota.routes.js";
import solicitudRutas from "./src/routes/solicitud.routes.js";
import donacionRutas from "./src/routes/donacion.routes.js";
import iaRutas from "./src/routes/ia.routes.js";
import subirImgRutas from "./src/routes/SubirImg.routes.js";

const app = express();
const PORT = process.env.PORT;

// Necesario detrás de un proxy (Vercel, Render) para las cookies secure
app.set("trust proxy", 1);

// Middlewares globales
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

// Conexión a la base de datos
await conectarDB();

// Ruta de salud
app.get("/api/health", (req, res) => {
  res.status(200).json({ ok: true, message: "API de EcoPaws funcionando" });
});

// Rutas principales
app.use("/api/auth", authRutas);
app.use("/api/mascotas", mascotaRutas);
app.use("/api/solicitudes", solicitudRutas);
app.use("/api/donaciones", donacionRutas);
app.use("/api/ia", iaRutas);
app.use("/api/subir-img", subirImgRutas);

// Ruta inexistente
app.use((req, res) => {
  res.status(404).json({ ok: false, message: "Ruta no encontrada" });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en el puerto ${PORT}`);
});
