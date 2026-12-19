import "dotenv/config";

import {
  MercadoPagoConfig,
  Preference,
  Payment,
} from "mercadopago";

// Validar que exista el token de Mercado Pago
if (!process.env.MP_ACCESS_TOKEN) {
  throw new Error("Falta configurar MP_ACCESS_TOKEN en el archivo .env");
}

// Inicializar cliente de Mercado Pago
export const clienteMP = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN,
});

// Validar monto de donación
export const validarMontoDonacion = (monto) => {
  if (!Number.isFinite(monto) || monto <= 0) {
    throw new Error("El monto debe ser un numero valido mayor a cero");
  }

  return monto;
};

// Crear preferencia para donación única
export const crearPreferenciaDonacion = async (donacion, tokenConsulta) => {
  if (!donacion._id) {
    throw new Error("La donación debe tener un ID");
  }

  const monto = validarMontoDonacion(donacion.monto);
  const preferencia = {
    items: [
      {
        title: "Donación EcoPaws",
        quantity: 1,
        unit_price: monto,
        currency_id: "ARS",
      },
    ],
    external_reference: donacion._id.toString(),
    notification_url: process.env.MP_WEBHOOK_URL,

 back_urls: {
  success: `${process.env.CLIENT_URL}/donacion/exito?external_reference=${donacion._id.toString()}&tokenConsulta=${encodeURIComponent(tokenConsulta)}`,

  pending: `${process.env.CLIENT_URL}/donacion/pendiente?external_reference=${donacion._id.toString()}&tokenConsulta=${encodeURIComponent(tokenConsulta)}`,

  failure: `${process.env.CLIENT_URL}/donacion/error?external_reference=${donacion._id.toString()}&tokenConsulta=${encodeURIComponent(tokenConsulta)}`,
},

//auto_return: "approved",
  };


  const preferenciaPago = new Preference(clienteMP);

  const respuesta = await preferenciaPago.create({
    body: preferencia,
  });

  return {
    id: respuesta.id,
    init_point: respuesta.init_point,
  };
};

// Consultar un pago por ID
export const obtenerPagoPorId = async (idPago) => {
  if (!idPago) {
    throw new Error("El ID del pago es obligatorio");
  }

  const pago = new Payment(clienteMP);

  const respuesta = await pago.get({
    id: idPago,
  });

  return respuesta;
};