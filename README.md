# Sylwester Corporation

Full-stack web app — Next.js 16 + TypeScript + PostgreSQL.

## Tech Stack

| Layer      | Choice                  |
|------------|-------------------------|
| Frontend   | Next.js 16 (App Router) |
| Styling    | Tailwind CSS v4         |
| Backend    | Next.js API Routes      |
| Database   | PostgreSQL 16           |
| ORM        | Prisma                  |
| Tests      | Vitest + React Testing Library |
| CI         | GitHub Actions          |
| Staging    | Vercel                  |

## Local Setup (< 15 minutes)

### Prerequisites

- Node.js 20+
- Docker Desktop (for PostgreSQL)

### Steps

```bash
# 1. Clone the repo
git clone <repo-url>
cd sylwester-app

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env

# 4. Start the database
docker compose up -d

# 5. Push the database schema
npm run db:push

# 6. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command              | Description                        |
|---------------------|------------------------------------|
| `npm run dev`        | Start dev server (localhost:3000)  |
| `npm run build`      | Build for production               |
| `npm run lint`       | Run ESLint                         |
| `npm run typecheck`  | Run TypeScript type check          |
| `npm test`           | Run tests (once)                   |
| `npm run test:watch` | Run tests in watch mode            |
| `npm run db:push`    | Sync schema to DB without migration|
| `npm run db:migrate` | Create and run a migration         |
| `npm run db:studio`  | Open Prisma Studio (DB GUI)        |

## Project Structure

```
src/
  app/
    api/health/route.ts   — Health check endpoint GET /api/health
    layout.tsx            — Root layout
    page.tsx              — Landing page
  lib/
    db.ts                 — Prisma client singleton
  test/
    setup.ts              — Vitest/JSDOM setup
prisma/
  schema.prisma           — Database schema
docker-compose.yml        — Local PostgreSQL
.github/workflows/ci.yml  — CI pipeline
```

## CI/CD

Every PR runs:
1. `npm run lint` — ESLint
2. `npm run typecheck` — TypeScript
3. `npm test` — Vitest unit tests

Merges to `main` auto-deploy to Vercel staging.

## Staging

Deployed to Vercel. Set the following environment variable in Vercel:

```
DATABASE_URL=<your-production-postgres-url>
```
