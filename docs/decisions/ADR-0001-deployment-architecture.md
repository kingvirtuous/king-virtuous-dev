# ADR-0001: Deployment & Runtime Architecture (Phase 1)

- **Date:** 2026-12-01
- **Status:** Accepted (Phase 1 deployment verified on 2026-12-26: Neon migration applied, API Worker database health connected, and web Worker routes smoke-tested)

## Context

King Virtuous requires a full-stack web application (public personal-brand site + private admin dashboard) and a backend API deployed on **free-tier Cloudflare Workers** (`kingvirtuous.workers.dev`) backed by **free-tier Neon PostgreSQL**.

Cloudflare Workers executes in V8 isolates (`workerd`) with a free-tier limit of **10 ms CPU time per HTTP invocation**, **128 MB memory**, and no persistent TCP socket pools.

## Decision

1. **Web Application (`apps/web`)**: Use Next.js App Router patterns compiled via **`vinext`** (`^1.4.7`) + **`@cloudflare/vite-plugin`** on Vite 8, routing requests through `vinext/server/fetch-handler` (`wrangler.jsonc` `run_worker_first` excluding `/_next/static/*`).
   - *Rationale:* `vinext` is Cloudflare's recommended default for new Workers Next.js apps, produces smaller Worker bundles and faster builds than wrapping `next build`, and removes the ~100 MB `next` binary dependency. `@opennextjs/cloudflare` remains the documented fallback if any future Next.js feature hits a `vinext` gap.
2. **Backend API (`apps/api`)**: Separate Hono Worker (`king-virtuous-api`) with `nodejs_compat`.
   - *Rationale:* Keeps API boundaries, validation, auth handlers, and scheduled jobs cleanly separated from UI rendering.
3. **Database Access (`packages/database`)**: Use Drizzle ORM (`drizzle-orm/neon-http`) with `@neondatabase/serverless` instantiated per request.
   - *Rationale:* Avoids module-scope TCP connection pools that fail in V8 isolates and stays compatible with Neon's auto-suspend free tier (1 GB storage, 100 CU-hours/month).

## Verification Evidence

- `npm run check -w @king-virtuous/web` (`vinext check`): 0 compatibility issues (94% score, 1 partial on `reactStrictMode` in App Router).
- `npm run build -w @king-virtuous/web` (`vite build`): RSC, SSR, and client chunks compiled cleanly.
- `vite preview --host 127.0.0.1 --port 4173` (`workerd`): `/`, `/admin`, and `/api/health` all returned HTTP `200`.
- `wrangler dev --port 8789` (`workerd`): `apps/api` `/` and `/health` both returned HTTP `200`.
- 2026-12-24: `npm run db:migrate -w @king-virtuous/database` applied the initial migration; a read-only Neon query confirmed `public.users` exists.
- 2026-12-24: Owner confirmed local API `/health` reports `database: "connected"` using the Neon connection configured in `apps/api/.dev.vars`.
- 2026-12-25: Owner confirmed deployed API `/health` returns HTTP 200 with `database: "connected"`.
- 2026-12-26: Deployed the web Worker at `https://king-virtuous.kingvirtuous.workers.dev`; live `/`, `/admin`, and `/api/health` returned HTTP 200, and an unknown route returned HTTP 404. The API `/health` continued to return HTTP 200 with `database: "connected"`.
