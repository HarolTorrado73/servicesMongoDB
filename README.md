# Social Media Dashboard API

Backend robusto para un panel de redes sociales, construido con Node.js, Express, JWT y MongoDB.

## Stack

- Node.js 20+
- Express
- MongoDB + Mongoose
- JWT (`jsonwebtoken`)
- `bcrypt`
- `dotenv`
- Docker / Docker Compose

## Caracteristicas

- Registro y login con JWT (expiracion de 1 hora).
- Middleware de autenticacion JWT para rutas protegidas.
- CRUD de publicaciones con validacion de contenido.
- Paginacion en `GET /posts`.
- Flujo web del lab con HTML estatico (`public/`) y redirects.
- Endpoints de API listos para clientes REST.
- Hardening base: `helmet`, `compression`, `express-rate-limit`, cookies seguras.

## Estructura

```text
src/
  app.js
  middleware/
    authenticateJWT.js
  models/
    user.js
    post.js
  routes/
    auth.js
    posts.js
public/
  index.html
  login.html
  register.html
  post.html
```

## Requisitos

- Node.js >= 20
- npm >= 10
- Docker Desktop (opcional, recomendado)

## Variables de entorno

Copia `.env.example` a `.env` y ajusta valores:

```bash
PORT=3000
MONGO_URI=mongodb://localhost:27017/social_dashboard
JWT_SECRET=change_this_jwt_secret
SESSION_SECRET=change_this_session_secret
NODE_ENV=development
```

## Ejecucion local (sin Docker)

```bash
npm install
npm run dev
```

## Ejecucion con Docker

```bash
docker compose up --build
```

API disponible en [http://localhost:3000](http://localhost:3000).

## Endpoints principales

### Auth

- `POST /register`
- `POST /login`
- `POST /login-redirect`
- `POST /logout`
- `GET /logout`

### Posts (protegidos)

- `POST /post`
- `POST /posts` (alias lab)
- `GET /posts?page=1&limit=5`
- `PUT /post/:id`
- `PUT /posts/:postId` (alias lab)
- `DELETE /post/:id`
- `DELETE /posts/:postId` (alias lab)

## Scripts utiles

- `npm run dev` -> modo desarrollo
- `npm start` -> modo produccion
- `npm run audit` -> auditoria de dependencias
- `npm run audit:fix` -> aplicar fixes de seguridad disponibles

## Seguridad

- No subas `.env` al repositorio.
- Usa secretos fuertes para `JWT_SECRET` y `SESSION_SECRET`.
- Configura `NODE_ENV=production` en despliegues reales.
- Revisa [SECURITY.md](SECURITY.md) para politicas de reporte.

## Calidad del repositorio

Documentacion y estandares incluidos:

- [CONTRIBUTING.md](CONTRIBUTING.md)
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- [SECURITY.md](SECURITY.md)
- [CHANGELOG.md](CHANGELOG.md)
- [LICENSE](LICENSE)

