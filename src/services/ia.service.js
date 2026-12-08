const MODELOS = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];

// Le manda el prompt a Gemini y devuelve el JSON como texto.
// Si un modelo falla (por ejemplo, saturado), prueba con el siguiente.
export const generarTexto = async (prompt) => {
  let ultimoError;

  for (const modelo of MODELOS) {
    try {
      // 1. URL de la API de Gemini con el modelo y la clave del .env
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent?key=${process.env.GEMINI_API_KEY}`;

      // 2. Enviar el prompt y pedir la respuesta en formato JSON
      const respuesta = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" },
        }),
      });

      const datos = await respuesta.json();

      // 3. Si Gemini responde con error, salta al siguiente modelo
      // 3. Si Gemini responde con error, se salta al siguiente modelo
      if (!respuesta.ok) {
        throw new Error(datos.error?.message || "Error al consultar Gemini");
      }

      // 4. Devuelve el texto de la respuesta
      // 4. Devolver el texto de la respuesta
      return datos.candidates[0].content.parts[0].text;
    } catch (error) {
      ultimoError = error;
    }
  }

  throw ultimoError;
};

// Test de compatibilidad: la IA elige la mejor mascota de la lista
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
- Si hay niños, no elijas mascotas con aptoNinos en false.
- Tené en cuenta el tamaño y el nivel de energía según el espacio y el tiempo.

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

// Redactor asistido: descripción corta + historia emotiva a partir de los rasgos
export const generarHistoriaMascotaTexto = async (rasgos) => {
  const prompt = `Sos el redactor de EcoPaws AI. Escribí en español la publicación de adopción de esta mascota usando solo estos rasgos (ignorá los campos vacíos):
${JSON.stringify(rasgos)}

Tono cálido y cercano, sin saludos ni introducciones.

Respondé en JSON con estas claves:
{ "descripcion": "descripción corta y atractiva de 2 oraciones", "historia": "historia emotiva de 1 o 2 párrafos" }`;

  return JSON.parse(await generarTexto(prompt));
};
