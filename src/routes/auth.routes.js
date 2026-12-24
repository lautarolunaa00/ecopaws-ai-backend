import { Router } from "express";
import {  registrar,  iniciarSesion, cerrarSesion,  verificarEmail,  reenviarCodigo,  obtenerPerfil,  login,  verificarCuentaEmail } from "../controllers/auth.controller.js";
import {  registroValidacion,  loginValidacion,  verificarEmailValidacion,  reenviarCodigoValidacion} from "../validators/auth.validator.js";
import { validar } from "../middlewares/validar.js";
import { autenticar } from "../middlewares/auth.js";
import {solicitarRecuperacion,restablecerPassword} from "../controllers/auth.controller.js";
import {forgotPasswordValidacion,resetPasswordValidacion,} from "../validators/auth.validator.js";

const rutas = Router();

rutas.post("/registro", registroValidacion, validar, registrar);
rutas.post("/login", loginValidacion, validar, login);
rutas.post("/logout", cerrarSesion);
rutas.post("/verificar-email", verificarEmailValidacion, validar, verificarCuentaEmail);
rutas.post("/reenviar-codigo", reenviarCodigoValidacion, validar, reenviarCodigo);
rutas.post("/forgot-password",  forgotPasswordValidacion,  validar,  solicitarRecuperacion);
rutas.post("/reset-password",  resetPasswordValidacion,  validar,  restablecerPassword);
rutas.get("/perfil", autenticar, obtenerPerfil);

export default rutas;
