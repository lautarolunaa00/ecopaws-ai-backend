import { v2 as cloudinary } from 'cloudinary';
import Mascota from '../models/Mascota.js';

// Subir imágenes
const subirImagen = async (req, res) => {
  try {
    const { id } = req.params;

    // Buscar mascota
    const mascota = await Mascota.findById(id);

    if (!mascota) {
      return res.status(404).json({
        ok: false,
        message: 'No existe esa mascota',
      });
    }

    // Obtener imágenes
    const imagenes = req.imagenes;

    // Subir imágenes a Cloudinary
    const resultados = await Promise.all(
      imagenes.map(async (imagen) => {
        const dataUri = `data:${imagen.mimetype};base64,${imagen.buffer.toString('base64')}`;

        return await cloudinary.uploader.upload(dataUri, {
          folder: 'mascotas',
        });
      })
    );

    // Preparar imágenes para MongoDB
    const nuevasImagenes = resultados.map(resultado => ({
      url: resultado.secure_url,
      publicId: resultado.public_id,
    }));

    // Guardar imágenes
    mascota.images.push(...nuevasImagenes);
    await mascota.save();

    return res.status(200).json({
      ok: true,
      message: 'Imágenes subidas correctamente',
      images: mascota.images,
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
};

export { subirImagen };