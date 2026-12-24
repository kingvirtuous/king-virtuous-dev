# Local Development & Deployment Guide

## 1. Environment Variables

Never commit `.env`, `.env.local`, or `.dev.vars` files.

### `packages/database/.env`
Copy from `packages/database/.env.example`:
- `DATABASE_URL` — Neon PostgreSQL connection string (`?sslmode=require`). Used by `drizzle-kit` for generating and running migrations.

### `apps/api/.dev.vars`
Copy from `apps/api/.dev.vars.example`:
- `DATABASE_URL` — Neon PostgreSQL connection string for local `wrangler dev`.
- `CORS_ORIGIN` — Allowed web origin (defaults to `http://localhost:3000`).

### `apps/web/.env.local`
Copy from `apps/web/.env.example`:
- `NEXT_PUBLIC_APP_URL` — Public URL of the web app (`http://localhost:3000` locally).
- `NEXT_PUBLIC_API_URL` — Public URL of the API Worker (`http://localhost:8787` locally).

## 2. Database Workflow (Drizzle + Neon)

Generate migrations after schema changes:
```bash
npm run db:generate -w @king-virtuous/database
```

Apply migrations to Neon (requires `DATABASE_URL` in `packages/database/.env`):
```bash
npm run db:migrate -w @king-virtuous/database
```

## 3. Running Locally

Start the Hono API Worker (`http://localhost:8787`):
```bash
npm run dev:api
```
Check health endpoint:
```bash
curl http://localhost:8787/health
```

Start the Next.js / `vinext` web app (`http://localhost:3000`):
```bash
npm run dev:web
```

## 4. Deploying to Cloudflare Workers (Free Tier)

1. Authenticate Wrangler once:
   ```bash
   npm exec -w @king-virtuous/api -- wrangler login
   ```
2. Set API Worker secret (never stored in `wrangler.jsonc`):
   ```bash
   npm exec -w @king-virtuous/api -- wrangler secret put DATABASE_URL
   ```
3. Deploy `apps/api` and `apps/web`:
   ```bash
   npm run deploy -w @king-virtuous/api
   npm run deploy -w @king-virtuous/web
   ```
