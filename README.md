# Secure User Management REST API

A Dockerized REST API for secure user management with registration, login, JWT authentication, CRUD user endpoints, SQLite persistence, unit tests, and OpenAPI/Swagger documentation.

## Features

- User registration
- User login with JWT
- Authenticated profile retrieval
- CRUD user management
- Role-based access control
- Password hashing with bcrypt
- SQLite database schema
- Swagger/OpenAPI documentation
- Unit tests with Jest and Supertest
- Docker and Docker Compose support

## Tech Stack

- Node.js
- Express.js
- SQLite
- JWT
- bcryptjs
- Swagger UI
- Jest
- Supertest
- Docker

## Database Schema

```sql
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

### Public Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/docs` | Swagger documentation |

### Protected Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/auth/profile` | Get current user profile | Authenticated user |
| GET | `/api/users` | List all users | Admin only |
| GET | `/api/users/:id` | Get user by ID | Owner or admin |
| PUT | `/api/users/:id` | Update user by ID | Owner or admin |
| DELETE | `/api/users/:id` | Delete user by ID | Admin only |

## Run Locally

```bash
npm install
cp .env.example .env
npm start
```

API runs at:

```text
http://localhost:3000
```

Swagger docs:

```text
http://localhost:3000/api/docs
```

## Run with Docker

```bash
docker build -t secure-user-management-api .
docker run -p 3000:3000 \
  -e JWT_SECRET=change_this_secret \
  secure-user-management-api
```

## Run with Docker Compose

```bash
docker compose up --build
```

## Run Tests

```bash
npm install
npm test
```

## Example Requests

### Register

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@example.com","password":"Password123!","role":"admin"}'
```

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"Password123!"}'
```

### Get Profile

```bash
curl http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Security Features

- Passwords are hashed using bcrypt.
- JWT is required for protected routes.
- Admin-only routes are protected using role-based access control.
- Helmet is used for secure HTTP headers.
- Sensitive configuration is handled using environment variables.
- Password hashes are never returned in API responses.

## Suggested Repository Name

```text
secure-user-management-api
```

## Task Submission Comment

```text
Completed the secure user management REST API task.

Repository: https://github.com/YOUR_USERNAME/secure-user-management-api

The repository includes Dockerized API source code, SQLite database schema, JWT authentication, user CRUD endpoints, unit tests, and Swagger/OpenAPI documentation.
```
