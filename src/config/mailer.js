import nodemailer from "nodemailer";

let transportador = null;

export const correoConfigurado = () => {
  return Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS);
};

export const obtenerTransportador = () => {
  if (!correoConfigurado()) {
    return null;
  }

  if (!transportador) {
    transportador = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  return transportador;
};

export const enviarCorreoVerificacion = async (
  email,
  name,
  verificationCode,
) => {
  const transportador = obtenerTransportador();

  if (!transportador) {
    throw new Error("El servicio de correo no está configurado");
  }

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Verificá tu correo en EcoPaws",
    html: `
      <h2>¡Bienvenido/a a EcoPaws, ${name}!</h2>
      <p>Gracias por registrarte en nuestra comunidad.</p>
      <p>Tu código de verificación es:</p>
      <h1 style="color: #4CAF50; letter-spacing: 5px;">
        ${verificationCode}
      </h1>
      <p>Este código expira en 15 minutos.</p>
      <p>Si no creaste una cuenta en EcoPaws, ignorá este correo.</p>
    `,
  };
  await transportador.sendMail(mailOptions);
};

export const enviarCorreoAprobacion = async (email, name, nombreMascota) => {
  const transportador = obtenerTransportador();

  if (!transportador) {
    throw new Error("El servicio de correo no está configurado");
  }
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "¡Felicidades! Tu solicitud de adopción fue aprobada",
    html: `
<h2>¡Felicidades, ${name}!</h2>
    <h1>¡${nombreMascota} está un paso más cerca de formar parte de tu familia!</h1>
    <p>Tu solicitud de adopción ha sido aprobada.</p>
    <p>Gracias por darle la oportunidad de tener un hogar lleno de amor.</p>
    <p>Comunicate con el refugio para coordinar la entrega de tu mascota.</p>
    <p>¡Gracias por ser parte de EcoPaws!</p>
    `,
  };
  await transportador.sendMail(mailOptions);
};

export const enviarCorreoRechazo = async (email, name, nombreMascota) => {
  const transportador = obtenerTransportador();

  if (!transportador) {
    throw new Error("El servicio de correo no está configurado");
  }
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Novedades sobre tu solicitud de adopción",
    html: `
     <h2>${name}, lo lamentamos mucho.</h2>
      <p>En esta oportunidad, tu solicitud de adopción de ${nombreMascota} no ha sido aprobada.</p>
      <p>Gracias por querer darle la oportunidad de tener un hogar lleno de amor.</p>
      <p>Podés comunicarte con el refugio para obtener más información sobre la decisión.</p>
      <p>¡No te desanimes! Hay muchas mascotas esperando encontrar una familia.</p>
      <p>¡Gracias por ser parte de EcoPaws!</p>
    `,
  };
  await transportador.sendMail(mailOptions);
};
