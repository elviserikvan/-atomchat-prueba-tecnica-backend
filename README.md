# Task Management Backend

Backend API construido con `NestJS`, `TypeScript`, `JWT` y `Firebase Firestore`. Desplegado en Vercel.

## Stack

- NestJS
- TypeScript
- Firebase Admin SDK + Firestore
- JWT
- Swagger
- ESLint + Husky + lint-staged

## Arquitectura

- Modular con separación por capas: `domain`, `application`, `infrastructure`
- Contratos de repositorio para desacoplar dominio de persistencia
- Casos de uso explícitos por operación
- Autenticación desacoplada del módulo de tareas

## Requisitos

- Node.js 20+
- Proyecto de Firebase con Firestore habilitado
- Service Account con rol `Cloud Datastore User` en IAM

## Instalación

```bash
npm install
```

## Variables de entorno

Copia `.env.example` a `.env` y completa los valores:

```env
APP_NAME=technical-challenge-backend
NODE_ENV=development
PORT=3000
JWT_SECRET=replace-with-a-long-random-secret
FIREBASE_PROJECT_ID=your-firebase-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY\n-----END PRIVATE KEY-----\n"
```

## Scripts

```bash
npm run start:dev   # desarrollo
npm run build       # compilar
npm run lint        # linting
npm run test        # tests
```

## API

### Auth
- `POST /auth/email-login`
- `POST /auth/firebase-login`

### Users
- `GET /users/by-email`
- `POST /users`

### Tasks
- `GET /tasks?status=PENDING&page=1&limit=6`
- `POST /tasks`
- `PATCH /tasks/:id`
- `DELETE /tasks/:id`

## Swagger

Disponible en la raíz de la app:

```
http://localhost:3000/
```

## Despliegue en Vercel

El proyecto incluye `vercel.json` y `src/vercel.ts` para despliegue serverless. Configura las variables de entorno en el dashboard de Vercel antes de desplegar.

```bash
vercel --prod
```
