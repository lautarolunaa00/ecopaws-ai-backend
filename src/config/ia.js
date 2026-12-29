// Configuración centralizada de la integración con Gemini.
// Todos los valores se leen del .env para poder cambiar de modelo o de URL
// sin tocar el código (ej: si Google da de baja un modelo).

const URL_POR_DEFECTO = "https://generativelanguage.googleapis.com/v1beta/models";
const MODELOS_POR_DEFECTO = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];
const TIMEOUT_POR_DEFECTO_MS = 20000;

// Convierte "modelo-a, modelo-b" en ["modelo-a", "modelo-b"] sin vacíos ni repetidos
const parsearModelos = (valor) => {
  if (!valor) return MODELOS_POR_DEFECTO;

  const modelos = [
    ...new Set(
      valor
        .split(",")
        .map((modelo) => modelo.trim())
        .filter(Boolean),
    ),
  ];

  return modelos.length > 0 ? modelos : MODELOS_POR_DEFECTO;
};
const normalizarUrl = (valor) =>
  (valor?.trim() || URL_POR_DEFECTO).replace(/\/+$/, "");

const parsearTimeout = (valor) => {
  const numero = Number(valor);
  return Number.isInteger(numero) && numero > 0 ? numero : TIMEOUT_POR_DEFECTO_MS;
};

export const configIA = {
  apiKey: process.env.GEMINI_API_KEY?.trim() || "",
  apiUrl: normalizarUrl(process.env.GEMINI_API_URL),
  modelos: parsearModelos(process.env.GEMINI_MODELOS),
  timeoutMs: parsearTimeout(process.env.GEMINI_TIMEOUT_MS),
};

export const iaConfigurada = () => Boolean(configIA.apiKey);
