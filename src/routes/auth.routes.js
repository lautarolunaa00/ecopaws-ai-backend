import { Router } from "express";
import {
  registrar,
  iniciarSesion,
  cerrarSesion,
  verificarEmail,
  reenviarCodigo,
  obtenerPerfil,
  login,
  verificarCuentaEmail,
  
} from "../controllers/auth.controller.js";
import {
  registroValidacion,
  loginValidacion,
  verificarEmailValidacion,
  reenviarCodigoValidacion,
} from "../validators/auth.validator.js";
import { validar } from "../middlewares/validar.js";
import { autenticar } from "../middlewares/auth.js";

const rutas = Router();

rutas.post("/registro", registroValidacion, validar, registrar);
rutas.post("/login", loginValidacion, validar, login);
rutas.post("/logout", cerrarSesion);
rutas.post("/verificar-email", verificarEmailValidacion, validar,verificarEmail,verificarCuentaEmail);
rutas.post("/reenviar-codigo", reenviarCodigoValidacion, validar, reenviarCodigo);
rutas.get("/perfil", autenticar, obtenerPerfil);

export default rutas;
