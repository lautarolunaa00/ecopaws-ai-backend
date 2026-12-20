# 🐾 EcoPaws AI – Backend

API REST de **EcoPaws AI**, una plataforma destinada a facilitar la adopción responsable y el tránsito de animales, conectando refugios con personas interesadas en brindarles un hogar.

El backend centraliza la lógica de negocio, la autenticación, la gestión de usuarios, mascotas y solicitudes, y la comunicación con servicios externos.

## ✨ Funcionalidades

- Registro, inicio y cierre de sesión.
- Autenticación mediante JSON Web Tokens (JWT).
- Control de acceso según roles de usuario.
- Gestión de mascotas mediante operaciones CRUD.
- Consulta y administración de solicitudes de adopción y tránsito.
- Revisión y resolución de solicitudes por parte del administrador.
- Envío de correos electrónicos de notificación.
- Gestión de imágenes mediante Cloudinary.
- Integración con servicios para donaciones.
- Rutas destinadas a funcionalidades de inteligencia artificial.

## 🛠️ Tecnologías utilizadas

- **Node.js:** entorno de ejecución.
- **Express 5:** framework para la API REST.
- **MongoDB:** base de datos NoSQL.
- **Mongoose:** modelado y gestión de datos.
- **JWT:** autenticación.
- **bcryptjs:** cifrado de contraseñas.
- **Express Validator:** validación de datos.
- **Cookie Parser:** lectura de cookies.
- **CORS:** configuración de comunicación entre frontend y backend.
- **Cloudinary:** almacenamiento y gestión de imágenes.
- **Brevo:** servicio de envío de correos electrónicos.
- **Mercado Pago:** integración de pagos y donaciones.
- **pnpm:** gestor de paquetes.

## 📁 Estructura del proyecto

```text
src/
├── config/       # Configuración y conexión a servicios
├── controllers/  # Lógica de las operaciones
├── middlewares/  # Autenticación y autorización
├── models/       # Modelos de MongoDB
├── routes/       # Definición de endpoints
├── services/     # Servicios externos
├── utils/        # Funciones auxiliares
└── validators/   # Validaciones de datos

index.js           # Punto de entrada del servidor
.env.example       # Ejemplo de variables de entorno
```

## 🚀 Instalación y ejecución

### Requisitos previos

- Node.js
- pnpm
- Una base de datos MongoDB.
- Credenciales de los servicios externos que se utilicen.

### 1. Clonar el repositorio

```bash
git clone https://github.com/lautarolunaa00/ecopaws-ai-backend.git
```

### 2. Ingresar a la carpeta

```bash
cd ecopaws-ai-backend
```

### 3. Instalar dependencias

```bash
pnpm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto, tomando como referencia `.env.example`.

```env
PORT=4000
MONGO_URI=tu_uri_de_mongodb
JWT_SECRET=tu_clave_secreta
JWT_EXPIRES=24h
CLIENT_URL=http://localhost:5173
NODE_ENV=development

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

BREVO_API_KEY=
EMAIL_REMITENTE=

MP_ACCESS_TOKEN=
GEMINI_API_KEY=
```

Completar las credenciales correspondientes a los servicios que se utilicen.

**Importante:** el archivo `.env` contiene información sensible y no debe subirse al repositorio. Se debe utilizar `.env.example` como referencia.

### 5. Ejecutar en modo desarrollo

```bash
pnpm dev
```

El servidor se ejecutará en el puerto configurado, por defecto:

```text
http://localhost:4000
```

## 🔎 Verificar el funcionamiento de la API

El backend cuenta con una ruta de salud para comprobar que el servidor está funcionando:

```http
GET /api/health
```

Respuesta esperada:

```json
{
  "ok": true,
  "message": "API de EcoPaws funcionando"
}
```

## 🔗 Principales rutas de la API

| Recurso                 | Prefijo            |
| ----------------------- | ------------------ |
| Autenticación           | `/api/auth`        |
| Mascotas                | `/api/mascotas`    |
| Solicitudes             | `/api/solicitudes` |
| Donaciones              | `/api/donaciones`  |
| Inteligencia artificial | `/api/ia`          |
| Imágenes                | `/api/subir-img`   |

## 🏗️ Ejecución en producción

Para iniciar el servidor:

```bash
pnpm start
```

## 🔗 Frontend

Este backend trabaja junto con el repositorio:

[EcoPaws AI – Frontend](https://github.com/jorgeangel2k5/ecopaws-ai-frontend)

## 👥 Proyecto

EcoPaws AI es un proyecto colaborativo desarrollado como parte de una formación Full Stack.
