# Rief – Frontend

## About

This is the frontend application of **Rief**, a platform that helps independent professionals and businesses showcase their services, connect with potential customers, and manage enquiries, quotes, and bookings.

The frontend provides the user interface for both professionals and customers, including public profiles, service listings, discovery, and management dashboards.

## Tech Stack

The frontend is built using:

- **Next.js 16** – React framework for building the application.
- **React 19** – Library for building user interfaces.
- **TypeScript** – Provides static typing and improves code reliability.
- **Tailwind CSS 4** – Utility-first CSS framework for styling.
- **TanStack React Query** – Handles server state and API data fetching.
- **TanStack React Form** – Manages forms and form validation.
- **Better Auth** – Handles user authentication.
- **Axios** – Used for HTTP requests to the backend.
- **Bun** – JavaScript runtime and package manager.

## Getting Started

### 1. Install dependencies

```bash
bun install
```

### 2. Start the development server

```bash
bun run dev
```

### 3. Open the application

Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command             | Description                            |
| ------------------- | -------------------------------------- |
| `bun run dev`       | Starts the development server.         |
| `bun run build`     | Builds the application for production. |
| `bun run start`     | Starts the production server.          |
| `bun run typecheck` | Checks TypeScript types.               |
| `bun run lint`      | Runs ESLint to check code quality.     |
| `bun run check`     | Runs type checking and linting.        |

## Project Structure

The frontend is responsible for the visual and interactive parts of Rief, including:

- User registration and authentication.
- Individual and business profiles.
- Public professional profiles.
- Service creation and management.
- Professional discovery and search.
- Customer enquiries and quotations.
- Booking management.
- Dashboard and account settings.

## Development

Make sure the backend is running and the required environment variables are configured before testing features that communicate with the API.
