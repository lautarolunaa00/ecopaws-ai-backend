import { configIA, iaConfigurada } from "../config/ia.js";

// Le manda el prompt a Gemini y devuelve el JSON como texto.
// Recorre los modelos configurados en el .env: si uno falla, prueba con el siguiente.
export const generarTexto = async (prompt) => {
  if (!iaConfigurada()) {
    throw new Error("El servicio de IA no está configurado (falta GEMINI_API_KEY)");
  }

  let ultimoError;

  for (const modelo of configIA.modelos) {
    try {
      // 1. URL armada con la base y el modelo del .env
      const url = `${configIA.apiUrl}/${encodeURIComponent(modelo)}:generateContent`;

      // 2. Enviar el prompt (la clave va en el header, no en la URL)
      const respuesta = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": configIA.apiKey,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" },
        }),
        signal: AbortSignal.timeout(configIA.timeoutMs),
      });

      const datos = await respuesta.json().catch(() => ({}));

      // 3. Si Gemini responde con error, se salta al siguiente modelo
      if (!respuesta.ok) {
        throw new Error(
          `[${modelo}] ${datos.error?.message || `Error ${respuesta.status} al consultar Gemini`}`,
        );
      }

      // 4. Devolver el texto de la respuesta (validando que exista)
      const texto = datos.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!texto) {
        throw new Error(`[${modelo}] Gemini devolvió una respuesta vacía`);
      }

      return texto;
    } catch (error) {
      ultimoError =
        error.name === "TimeoutError"
          ? new Error(`[${modelo}] Gemini no respondió a tiempo`)
          : error;
    }
  }

  throw ultimoError;
};

// Test de compatibilidad
export const obtenerRecomendacionCompatibilidad = async (
  respuestas,
  mascotas
) => {
  const prompt = `Sos un asesor de adopción de mascotas de EcoPaws AI.
Elegí la mascota más compatible con este adoptante:
- Espacio donde vive: ${respuestas.espacio}
- Tiempo disponible: ${respuestas.tiempoDisponible}
- Hay niños en casa: ${respuestas.presenciaNinos ? "sí" : "no"}

Mascotas disponibles:
${JSON.stringify(mascotas)}

Reglas:
- Elegí solo una mascota de la lista.
- Si hay niños, no elijas mascotas con goodWithKids en false.
- Tené en cuenta el tamaño (size) y el nivel de energía (energyLevel) según el espacio y el tiempo.

Respondé en JSON con estas claves:
{ "mascotaId": "id de la mascota elegida", "nombreMascota": "nombre", "puntajeCompatibilidad": 90, "motivo": "explicación corta en español" }`;

  const resultado = JSON.parse(await generarTexto(prompt));

  // Evita que la IA invente una mascota que no está en la lista
  const mascota = mascotas.find(
    (m) => String(m._id || m.id) === String(resultado.mascotaId)
  );

  if (!mascota) {
    throw new Error("La IA eligió una mascota que no está en la lista");
  }

  return { recomendacion: resultado, mascota };
};

// Redactor asistido
export const generarHistoriaMascotaTexto = async (rasgos) => {
  const prompt = `Sos el redactor de EcoPaws AI. Escribí en español la publicación de adopción de esta mascota usando solo estos rasgos (ignorá los campos vacíos):
${JSON.stringify(rasgos)}

Tono cálido y cercano, sin saludos ni introducciones.

Respondé en JSON con estas claves:
{ "description": "descripción corta y atractiva de 2 oraciones", "story": "historia emotiva de 1 o 2 párrafos" }`;

  return JSON.parse(await generarTexto(prompt));
};
