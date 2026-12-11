# MoreIdea Next.js monorepo

Monorepo containing the MoreIdea Next.js web app and the existing NestJS API.
The web app reuses the current React screens, components, styles, and routes.

## Setup

1. Install Node.js 18 or newer.
2. Copy `.env.example` to `.env` and fill in the database and Gemini credentials.
3. Install dependencies from this directory with `npm install`.
4. Start both applications with `npm run dev`.

The web app runs at <http://localhost:8888>, the API at <http://localhost:5252>,
and the API Swagger UI at <http://localhost:5252/swagger>. Qdrant must be running
at the URL in `QDRANT_URL` (default `http://localhost:6333`).

Useful commands: `npm run dev:web`, `npm run dev:api`, `npm run build:web`,
`npm run build:api`, and `npm run build`.
