# Finance Dashboard Backend

A clean and scalable Node.js backend for a Finance Dashboard system.

## Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- dotenv

## Project Structure

- controllers/
- models/
- routes/
- middleware/
- services/
- config/
- utils/
- app.js
- server.js

## Setup

1. Install dependencies:

```bash
npm install
```

1. Create environment file:

```bash
cp .env.example .env
```

1. Start in development mode:

```bash
npm run dev
```

## Run with Docker (API + MongoDB)

1. Create your environment file:

```bash
cp .env.example .env
```

1. Build and start containers:

```bash
docker compose up --build
```

1. Stop containers:

```bash
docker compose down
```

1. Stop and remove MongoDB volume data:

```bash
docker compose down -v
```

## Run with Docker (Development with live reload)

This mode uses `Dockerfile.dev`, `nodemon`, and bind mounts so code changes reload automatically.

1. Create your environment file:

```bash
cp .env.example .env
```

1. Start development containers:

```bash
docker compose -f docker-compose.dev.yml up --build
```

1. Stop development containers:

```bash
docker compose -f docker-compose.dev.yml down
```

1. Stop and remove development MongoDB volume data:

```bash
docker compose -f docker-compose.dev.yml down -v
```

## API Route Examples

### Auth

- POST /api/auth/register
- POST /api/auth/login

### Users (Admin only)

- POST /api/users
- GET /api/users
- PATCH /api/users/:id

### Records

- GET /api/records (viewer/analyst/admin)
- POST /api/records (admin)
- PATCH /api/records/:id (admin)
- DELETE /api/records/:id (admin)

### Dashboard

- GET /api/dashboard/summary (viewer/analyst/admin)

## Records Query Parameters

- type: income | expense
- category: any category name
- startDate: ISO date string
- endDate: ISO date string
- page: number (default 1)
- limit: number (default 10, max 100)

## Notes

- Passwords are hashed with bcrypt before storage.
- JWT token required for protected routes using `Authorization: Bearer <token>`.
- Uses centralized error handling and validation.
