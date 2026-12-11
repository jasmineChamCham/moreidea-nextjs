<div align="center">

# ✨ MoreIdea Next.js ✨

*MoreIdea in one Next.js and NestJS monorepo 🚀*

</div>

---

## 🌟 Purpose

**MoreIdea Next.js** is the standalone monorepo for the MoreIdea app. It keeps the
Next.js web app and NestJS API in one repository so they can be developed together
and deployed to Netlify as one site.

The app helps you discover, organize, and develop ideas inspired by:

- 🧙‍♂️ **Visionary Mentors**
- 🌍 **Books and Video Sources**
- 🎯 **Topics and Related Ideas**
- 💬 **Insightful Mentor Quotes**

Explore practical applications and examples, save favorite ideas, and find related
content through semantic search.

⚡ The **Next.js frontend** calls the **NestJS REST API** at `/api/v1`. In
development, Next.js proxies API requests to the local backend. On Netlify, the
same path is routed to a Netlify Function built from the API in this repository.
The app uses **PostgreSQL** and **Qdrant** for data and vector search.

---

## 🛠️ Technologies Used

- ⚛️ [**React 18**](https://react.dev/) - Component-based user interfaces
- ▲ [**Next.js 14**](https://nextjs.org/) - Web app framework and development server
- 📘 [**TypeScript**](https://www.typescriptlang.org/) - Typed application code
- 🎨 [**Tailwind CSS**](https://tailwindcss.com/) - Utility-first styling
- 🧩 [**Radix UI**](https://www.radix-ui.com/) - Accessible interface primitives
- 🔄 [**TanStack Query**](https://tanstack.com/query/latest) - Server-state and data synchronization
- 🌐 [**Axios**](https://axios-http.com/) - HTTP client
- 🪺 [**NestJS**](https://nestjs.com/) - Backend REST API
- 🐘 [**PostgreSQL**](https://www.postgresql.org/) and [**Prisma**](https://www.prisma.io/) - Relational data storage
- 🧭 [**Qdrant**](https://qdrant.tech/) - Vector database for semantic search
- 🧠 [**Transformers.js**](https://huggingface.co/docs/transformers.js) - Text embeddings for migration and search workflows

---

## 📁 Project Structure

```text
moreidea-nextjs/
├── apps/
│   ├── api/     # NestJS API, Prisma schema, and migration scripts
│   └── web/     # Next.js frontend
├── netlify/
│   └── functions/
│       └── api.ts # Netlify Function entry point for the NestJS API
├── .env.example # Local backend environment variables
├── netlify.toml # Netlify build and /api routing configuration
├── package.json # npm workspace commands
└── package-lock.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20 or newer
- npm
- A PostgreSQL database
- A Qdrant instance (local or Qdrant Cloud)

### Configure environment

From this directory, copy the example file and fill in the values:

```bash
cp .env.example .env
```

Set `DATABASE_URL` and `DIRECT_URL` to your PostgreSQL connection strings. Set
`QDRANT_URL` to your Qdrant endpoint and `QDRANT_API_KEY` to your Qdrant Cloud
API key when applicable. Add `GEMINI_API_KEY` and `YOUTUBE_API_KEY` for the AI and
YouTube features. Keep `.env` private and never commit credentials. The frontend
uses the same-origin `/api/v1` path, so it does not need `NEXT_PUBLIC_API_URL`.

### Install and run

```bash
npm install
npm run dev
```

The apps are available at:

- 🖥️ Frontend: <http://localhost:8888>
- 🔌 API via the frontend proxy: <http://localhost:8888/api/v1>
- 🔌 Direct local API: <http://localhost:5252>
- 📚 Swagger API docs: <http://localhost:5252/swagger>

To run either app separately, use `npm run dev:web` or `npm run dev:api`.

### Deploy to Netlify

Connect this repository to Netlify and use the repository root for the build.
`netlify.toml` builds `apps/web` and deploys the NestJS API from
`netlify/functions/api.ts` as a Netlify Function. Both use the same site domain:
`/api/v1` routes to the API, so you do not need to deploy a second API site or set
`NEXT_PUBLIC_API_URL`. Add the backend credentials from `.env.example` as Netlify
environment variables before deploying.

Netlify Functions cap buffered request payloads at 6 MB (about 4.5 MB for binary
uploads), so PDF uploads larger than that will need direct object storage upload or
a different Netlify hosting mode for the API.

---

## 🧭 Migrate Embeddings to Qdrant

After configuring the database and Qdrant variables in the repository root `.env`, run:

```bash
cd apps/api
npx ts-node scripts/migrate-embeddings-to-qdrant.ts
```

The script reads quotes and source ideas from PostgreSQL, generates 768-dimensional
embeddings, and upserts them into the `quotes` and `source_ideas` Qdrant collections.
The first run may download the embedding model.

---

## 📦 Useful Commands

Run these from the repository root:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the frontend and API together |
| `npm run dev:web` | Start only the frontend |
| `npm run dev:api` | Start only the API |
| `npm run build:web` | Build the frontend |
| `npm run build:api` | Build the API |
| `npm run build` | Build both apps |

---

## 💡 Keep Creating

Collect inspiration, connect ideas, and turn what you learn into something practical. ✨
