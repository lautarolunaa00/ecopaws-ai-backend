// TODO: configurar Cloudinary con las variables CLOUDINARY_* y exportar la instancia
import { v2 as cloudinary } from 'cloudinary';

//configuracion de cloudinary
cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET,
    });

