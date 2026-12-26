# Rief – Backend

## About

This is the backend application of **Rief**, responsible for handling the platform's server-side functionality and data management.

It provides the API used by the frontend, manages communication with the database, handles authentication, and processes the main platform operations.

The backend supports core features such as user profiles, services, customer enquiries, quotes, and bookings.

## Tech Stack

The backend is built using:

- **Bun** – JavaScript runtime and package manager.
- **Elysia.js** – Lightweight framework for building APIs.
- **TypeScript** – Provides static typing and code reliability.
- **Prisma ORM 7** – Database toolkit for interacting with PostgreSQL.
- **PostgreSQL** – Relational database used to store application data.
- **Better Auth** – Handles authentication and session management.
- **OpenAPI** – Used for API documentation.

## Getting Started

### 1. Install dependencies

```bash
bun install
```

### 2. Configure environment variables

Create a `.env` file and configure the required database and application environment variables.

### 3. Start the development server

```bash
bun run dev
```

The development server runs in watch mode and automatically restarts when changes are detected.

## Available Scripts

| Command        | Description                                      |
| -------------- | ------------------------------------------------ |
| `bun run dev`  | Starts the development server in watch mode.     |
| `bun run test` | Runs the test script (currently not configured). |

## Main Responsibilities

The backend handles the main functionality of Rief, including:

- User authentication and session management.
- Individual and business profile management.
- Service creation and management.
- Customer and enquiry management.
- Quote creation and acceptance.
- Booking creation and management.
- Database operations and relationships.
- API endpoints and request validation.

## Database

Rief uses **PostgreSQL** as its relational database and **Prisma ORM** to manage database models, relationships, and queries.

## Development

Make sure PostgreSQL is running and the required environment variables are configured before starting the backend.

The frontend communicates with the backend through its API endpoints.
