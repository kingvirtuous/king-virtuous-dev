# ADR-0001: Deployment & Runtime Architecture (Phase 1)

- **Date:** 2026-12-01
- **Status:** Accepted (locally verified in `workerd`; live cloud deployment pending owner `wrangler login` and Neon `DATABASE_URL`)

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

- `pnpm --filter @king-virtuous/web check` (`vinext check`): 0 compatibility issues (94% score, 1 partial on `reactStrictMode` in App Router).
- `pnpm --filter @king-virtuous/web build` (`vite build`): RSC, SSR, and client chunks compiled cleanly.
- `vite preview --host 127.0.0.1 --port 4173` (`workerd`): `/`, `/admin`, and `/api/health` all returned HTTP `200`.
- `wrangler dev --port 8789` (`workerd`): `apps/api` `/` and `/health` both returned HTTP `200`.
- Pending: Live `wrangler deploy` and live Neon `SELECT 1` / `db:migrate` once owner authenticates Wrangler and configures `DATABASE_URL`.
