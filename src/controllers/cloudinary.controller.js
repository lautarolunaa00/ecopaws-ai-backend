import cloudinary from "../config/cloudinary.js";
import { errorServidor } from "../utils/respuestas.js";

// Sube las imágenes a Cloudinary y devuelve { url, publicId } de cada una.
// La mascota las guarda después, al crearse o editarse.
const subirImagen = async (req, res) => {
  try {
    const resultados = await Promise.all(
      req.imagenes.map((imagen) => {
        const dataUri = `data:${imagen.mimetype};base64,${imagen.data.toString("base64")}`;
        return cloudinary.uploader.upload(dataUri, { folder: "mascotas" });
      }),
    );

    const images = resultados.map((resultado) => ({
      url: resultado.secure_url,
      publicId: resultado.public_id,
    }));

    return res.status(200).json({
      ok: true,
      message: "Imágenes subidas correctamente",
      images,
    });
  } catch (error) {
    return errorServidor(res, error);
  }
};

export { subirImagen };
