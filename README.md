# Auth Service

Microservicio de autenticación. Registra usuarios, verifica credenciales y genera tokens JWT compatibles con el API Gateway.

## Arquitectura
```
API Gateway :3000
      └── Auth Service :3001
                └── PostgreSQL :5432
```

## Funcionalidades

- Registro de usuarios con contraseña hasheada (bcrypt, salt 10)
- Login con generación de JWT firmado (expira en 24h)
- Validación de email y longitud de password
- Tabla de usuarios creada automáticamente al iniciar
- Health check endpoint

## Requisitos

- Docker y Docker Compose

## Levantar el servicio
```bash
git clone https://github.com/willy9461/auth-service.git
cd auth-service
cp .env.example .env
docker compose up --build
```

## Endpoints

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| GET | /health | No | Estado del servicio |
| POST | /api/auth/registro | No | Registrar nuevo usuario |
| POST | /api/auth/login | No | Iniciar sesión y obtener JWT |

## Ejemplos de uso
```bash
# Registro
curl -X POST http://localhost:3001/api/auth/registro \
  -H "Content-Type: application/json" \
  -d '{"email":"usuario@ejemplo.com","password":"password123"}'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"usuario@ejemplo.com","password":"password123"}'

# Usar el token en el API Gateway
curl -H "Authorization: Bearer <token>" http://localhost:3000/api/recursos
```

## Variables de entorno

| Variable | Descripción |
|----------|-------------|
| PORT | Puerto del servicio (default: 3001) |
| JWT_SECRET | Debe coincidir con el del API Gateway |
| DB_HOST | Host de PostgreSQL |
| DB_PORT | Puerto de PostgreSQL (default: 5432) |
| DB_NAME | Nombre de la base de datos |
| DB_USER | Usuario de PostgreSQL |
| DB_PASSWORD | Contraseña de PostgreSQL |

## Stack

- Node.js 22
- Express 5
- PostgreSQL 16
- bcryptjs
- jsonwebtoken
- Docker + Docker Compose

## Estructura
```
src/
├── controllers/
│   └── auth.controller.js    # Lógica de registro y login
├── middleware/
│   └── validate.middleware.js # Validación de inputs
├── models/
│   └── user.model.js          # Queries a PostgreSQL
├── routes/
│   └── auth.routes.js         # Definición de endpoints
├── config/
│   └── db.config.js           # Pool de conexiones PostgreSQL
└── app.js                     # Entry point
```
