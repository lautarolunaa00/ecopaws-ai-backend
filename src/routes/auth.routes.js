import { Router } from "express";
import {
  registrar,
  iniciarSesion,
  cerrarSesion,
  verificarEmail,
  reenviarCodigo,
  obtenerPerfil,
} from "../controllers/auth.controller.js";
import {
  registroValidacion,
  loginValidacion,
  verificarEmailValidacion,
  reenviarCodigoValidacion,
} from "../validators/auth.validator.js";
import { validar } from "../middlewares/validar.middleware.js";
import { autenticar } from "../middlewares/auth.middleware.js";

const rutas = Router();

rutas.post("/registro", registroValidacion, validar, registrar);
rutas.post("/login", loginValidacion, validar, iniciarSesion);
rutas.post("/logout", cerrarSesion);
rutas.post("/verificar-email", verificarEmailValidacion, validar, verificarEmail);
rutas.post("/reenviar-codigo", reenviarCodigoValidacion, validar, reenviarCodigo);
rutas.get("/perfil", autenticar, obtenerPerfil);

export default rutas;
