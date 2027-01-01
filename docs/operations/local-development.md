# Local Development & Deployment Guide

## 1. Environment Variables

Never commit `.env`, `.env.local`, or `.dev.vars` files.

### `packages/database/.env`

Copy from `packages/database/.env.example`:

- `DATABASE_URL` — Neon PostgreSQL connection string (`?sslmode=require`). Used by `drizzle-kit` for generating and running migrations.

### `apps/api/.dev.vars`

Copy from `apps/api/.dev.vars.example`:

- `DATABASE_URL` — Neon PostgreSQL connection string for local `wrangler dev`.
- `CORS_ORIGIN` and `TRUSTED_ORIGINS` — Comma-separated, exact web origins. Locally this is `http://localhost:3000`.
- `BETTER_AUTH_URL` — API origin; locally this is `http://localhost:8787`.
- `BETTER_AUTH_SECRET` — A random secret of at least 32 characters. Generate locally with `node -p "require('node:crypto').randomBytes(32).toString('base64url')"` and never share or commit it.

Better Auth encrypts TOTP secrets and recovery codes with `BETTER_AUTH_SECRET`. If local and production environments share the same Neon database, configure the same secret in both environments. Use different secrets only with separate databases.

### `apps/web/.env.local`

Copy from `apps/web/.env.example`:

- `NEXT_PUBLIC_APP_URL` — Public URL of the web app (`http://localhost:3000` locally).
- `NEXT_PUBLIC_API_URL` — API Worker origin (`http://localhost:8787` locally). The browser uses same-origin `/api` routes on the web Worker, which proxies to this API origin so auth cookies remain first-party.

## 2. Database Workflow (Drizzle + Neon)

Generate migrations after schema changes:

```bash
npm run db:generate -w @king-virtuous/database
```

Apply migrations to Neon (requires `DATABASE_URL` in `packages/database/.env`):

```bash
npm run db:migrate -w @king-virtuous/database
```

For auth schema changes, generate and review the SQL migration before applying it. The auth migration must be applied before creating the first owner account.

Create the first owner only after applying the reviewed migration. The interactive command reads `DATABASE_URL` from `packages/database/.env`, refuses to run when any user exists, and does not expose a public registration endpoint:

```bash
npm run auth:bootstrap -w @king-virtuous/api
```

Use a private password manager to save the one-time recovery codes displayed during authenticator setup.

## 3. Running Locally

The web dev server stores Vite's dependency cache in the operating system's temporary directory to avoid Windows file-lock errors in the workspace.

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
2. Set API Worker secrets (never stored in `wrangler.jsonc`):
   ```bash
   npm exec -w @king-virtuous/api -- wrangler secret put DATABASE_URL
   npm exec -w @king-virtuous/api -- wrangler secret put BETTER_AUTH_SECRET
   ```
   The auth secret must be a high-entropy random value of at least 32 characters. If production shares the local Neon database, enter the same value configured in `apps/api/.dev.vars`; Better Auth needs it to decrypt the stored TOTP and recovery-code data. Use a different secret only when production has a separate database. The exact deployed web and API origins are configured in the Wrangler files; update both if the Worker hostnames change.
3. Deploy `apps/api` and `apps/web`:
   ```bash
   npm run deploy -w @king-virtuous/api
   npm run deploy -w @king-virtuous/web
   ```
   The web workspace uses the `@vinext/cloudflare` CLI; its deploy script runs `vinext-cloudflare deploy`. The currently verified Worker URL is `https://king-virtuous.kingvirtuous.workers.dev`.
