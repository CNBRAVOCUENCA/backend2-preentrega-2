# TechMeet API — Pre-entrega 2: Registro seguro de usuarios

API backend para una **plataforma de meetups de tecnología**: personas organizadoras publican meetups, charlas y workshops, y las personas usuarias se inscriben. Proyecto del curso Programación Backend II (Coderhouse).

## Temática

Meetups de tecnología. Los roles del sistema son:

- **admin**: gestiona usuarios, eventos e inscripciones.
- **organizer**: comunidad o persona que crea y administra sus meetups.
- **user**: asistente que consulta meetups y se inscribe.

## Tecnologías

- Node.js (ESM)
- Express
- MongoDB Atlas + Mongoose
- dotenv
- bcrypt

## Instalación

```bash
git clone <url-de-este-repo>
cd <carpeta-del-repo>
npm install
```

## Variables de entorno

Copiá `.env.example` como `.env` y completá los valores. El archivo `.env` no se sube al repositorio.

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor (por defecto 8080) |
| `NODE_ENV` | `development` o `production` (en producción la cookie se marca `secure`) |
| `MONGO_URL` | Cadena de conexión de MongoDB Atlas |
| `JWT_SECRET` | Clave para firmar los JWT (se usa a partir de la Pre-entrega 3) |

## Cómo ejecutar

```bash
npm start      # modo normal
npm run dev    # se reinicia solo al guardar cambios
```

El servidor queda en `http://localhost:8080` (o el puerto configurado).

## Estructura de carpetas

Cada capa tiene una sola responsabilidad: **ruta → controller → service → repository → DAO → modelo**.

```
src/
├── app.js                 # configura Express y monta las rutas
├── server.js              # conecta a MongoDB y levanta el servidor
├── config/                # env.js (variables de entorno), db.js (conexión)
├── routes/                # health, events, sessions
├── controllers/           # reciben la request y responden
├── services/              # lógica de negocio
├── repositories/          # intermediario entre services y DAO
├── dao/                   # acceso a datos con Mongoose
├── models/                # User y Event
├── middlewares/           # manejo de errores y 404
└── utils/                 # hash.js (bcrypt), validators.js, user.dto.js, httpError.js
```

## Rutas disponibles

| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| GET | `/api/health` | Estado del servidor | Pública |
| GET | `/api/events` | Lista los eventos publicados | Pública |
| POST | `/api/sessions/register` | Registra un usuario | Pública |

## Ejemplos de request y response

**GET /api/health** → `200`
```json
{ "status": "ok", "message": "Servidor activo", "timestamp": "2026-12-11T16:00:00.000Z" }
```

**GET /api/events** → `200`
```json
{ "status": "success", "payload": [] }
```

**POST /api/sessions/register**

Campos que espera el body: `first_name`, `last_name`, `email` (formato válido) y `password` (mínimo 8 caracteres). El campo `role` se ignora: todos los registros públicos son `user`.

```json
{ "first_name": "Ana", "last_name": "Paz", "email": "  ANA@Mail.com ", "password": "12345678" }
```
`201` (email normalizado, sin password):
```json
{ "status": "success", "message": "Usuario registrado",
  "payload": { "id": "6b1c...", "first_name": "Ana", "last_name": "Paz", "email": "ana@mail.com", "role": "user" } }
```
`400` campos faltantes o email inválido:
```json
{ "status": "error", "message": "El email no tiene un formato válido" }
```
`409` email ya registrado:
```json
{ "status": "error", "message": "El email ya está registrado" }
```
La contraseña se guarda hasheada con bcrypt (`utils/hash.js`) y nunca se devuelve.

## Casos probados

- `GET /api/health` responde 200
- Registro exitoso (201, sin password)
- Campos faltantes (400)
- Email con formato inválido (400)
- Email ya registrado (409)
- La contraseña queda hasheada en la base
