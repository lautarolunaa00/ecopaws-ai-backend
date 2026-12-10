import "dotenv/config";
import { MercadoPagoConfig,
   Preference,
   PreApproval,
   Payment
   } 
   from "mercadopago";

// Validar que exista el token de Mercado Pago
if (!process.env.MP_ACCESS_TOKEN) {
  throw new Error("Falta configurar MP_ACCESS_TOKEN en el archivo .env");
}

// Inicializamos el cliente de Mercado Pago
export const clienteMP = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN,
});

// Crear preferencia de una donación única
export const crearPreferenciaDonacion = async (donacion) => {

  if (!donacion._id) {
  throw new Error("La donación debe tener un ID");
}

  const monto = donacion.monto;

  if (!Number.isFinite(monto) || monto <= 0) {
    throw new Error("El monto debe ser un numero valido mayor a cero");
  }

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

// Crear suscripción mensual
export const crearSuscripcionMensual = async (donacion) => {
  const monto = donacion.monto;

  if (!Number.isFinite(monto) || monto <= 0) {
    throw new Error("El monto debe ser mayor a cero");
  }

  if (!donacion.donanteEmail) {
    throw new Error("El correo del donante es obligatorio");
  }

  if (!donacion._id) {
  throw new Error("La donación debe tener un ID");
}

  const suscripcion = new PreApproval(clienteMP);

  const respuesta = await suscripcion.create({
    body: {
      reason: "Donación mensual EcoPaws",
      external_reference: donacion._id.toString(),
      payer_email: donacion.donanteEmail,

      auto_recurring: {
        frequency: 1,
        frequency_type: "months",
        transaction_amount: monto,
        currency_id: "ARS",
      },

      back_url: process.env.CLIENT_URL,
      status: "pending",
    },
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
