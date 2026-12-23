export const correoConfigurado = () => {
  return Boolean(process.env.BREVO_API_KEY && process.env.EMAIL_REMITENTE);
};

export const enviarCorreo = async ({ destinatario, asunto, html }) => {
  if (!correoConfigurado()) {
    throw new Error("El servicio de correo no está configurado");
  }

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "api-key": process.env.BREVO_API_KEY,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      sender: {
        name: "EcoPaws",
        email: process.env.EMAIL_REMITENTE,
      },
      to: [{ email: destinatario }],
      subject: asunto,
      htmlContent: html,
    }),
  });

  if (!response.ok) {
    const errorDetalle = await response.text();
    throw new Error(
      `Error al enviar correo (${response.status}): ${errorDetalle}`,
    );
  }

  return await response.json();
};

export const enviarCorreoVerificacion = async (
  email,
  name,
  verificationCode,
) => {
  await enviarCorreo({
    destinatario: email,
    asunto: "Verificá tu correo en EcoPaws",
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
  });
};

export const enviarCorreoAprobacion = async (email, name, nombreMascota) => {
  await enviarCorreo({
    destinatario: email,
    asunto: "¡Felicidades! Tu solicitud de adopción fue aprobada",
    html: `
      <h2>¡Felicidades, ${name}!</h2>
      <h1>¡${nombreMascota} está un paso más cerca de formar parte de tu familia!</h1>
      <p>Tu solicitud de adopción ha sido aprobada.</p>
      <p>Gracias por darle la oportunidad de tener un hogar lleno de amor.</p>
      <p>Comunicate con el refugio para coordinar la entrega de tu mascota.</p>
      <p>¡Gracias por ser parte de EcoPaws!</p>
    `,
  });
};

export const enviarCorreoRechazo = async (email, name, nombreMascota) => {
  await enviarCorreo({
    destinatario: email,
    asunto: "Novedades sobre tu solicitud de adopción",
    html: `
      <h2>${name}, lo lamentamos mucho.</h2>
      <p>En esta oportunidad, tu solicitud de adopción de ${nombreMascota} no ha sido aprobada.</p>
      <p>Gracias por querer darle la oportunidad de tener un hogar lleno de amor.</p>
      <p>Podés comunicarte con el refugio para obtener más información sobre la decisión.</p>
      <p>¡No te desanimes! Hay muchas mascotas esperando encontrar una familia.</p>
      <p>¡Gracias por ser parte de EcoPaws!</p>
    `,
  });
};


export const enviarCorreoRecuperacion = async (email, name, resetUrl) => {
  await enviarCorreo({
    destinatario: email,
    asunto: "Recuperá tu contraseña en EcoPaws",
    html: `
      <h2>Hola, ${name}</h2>
      <p>Recibimos una solicitud para restablecer tu contraseña en EcoPaws.</p>
      <p>Hacé clic en el siguiente botón para crear una nueva contraseña:</p>
      <p style="margin: 24px 0;">
        <a
          href="${resetUrl}"
          style="background-color: #f59e0b; color: #09090b; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;"
        >
          Restablecer contraseña
        </a>
      </p>
      <p>O copiá y pegá este enlace en tu navegador:</p>
      <p>${resetUrl}</p>
      <p>Este enlace expira en 15 minutos.</p>
      <p>Si no solicitaste este cambio, podés ignorar este correo.</p>
    `,
  });
};