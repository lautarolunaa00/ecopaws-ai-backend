import { pendiente, errorServidor } from "../utils/respuestas.js";

// TODO: crear la Donacion pendiente y devolver el init_point de MercadoPago (preferencia si es única, suscripción si es mensual)
const crearDonacion = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: consultar el pago en MercadoPago y actualizar mpPaymentId y estado de la Donacion
const webhookMercadoPago = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

// TODO: listar las donaciones del usuario autenticado
const obtenerMisDonaciones = async (req, res) => {
  try {
    return pendiente(res);
  } catch (error) {
    return errorServidor(res, error);
  }
};

export { crearDonacion, webhookMercadoPago, obtenerMisDonaciones };
