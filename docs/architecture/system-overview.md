# System Overview (Phase 1 Foundation)

## Monorepo Boundaries

- **`apps/web` (`@king-virtuous/web`)**: Next.js App Router frontend built with `vinext` and Tailwind CSS v4, targeting Cloudflare Workers. Contains public routes (`/`) and private admin workspace routes (`/admin`, auth-protected in Phase 2).
- **`apps/api` (`@king-virtuous/api`)**: Hono backend API running on Cloudflare Workers. Handles health checks, database connectivity, and future business/admin APIs.
- **`packages/database` (`@king-virtuous/database`)**: Drizzle ORM schemas, SQL migrations, and per-request Neon HTTP client (`@neondatabase/serverless`).
- **`packages/shared` (`@king-virtuous/shared`)**: Runtime-agnostic TypeScript types, domain constants, Zod schemas, and exact integer minor-unit financial helpers.
- **`packages/ui` (`@king-virtuous/ui`)**: Shared design tokens (`tokens.css`) and reusable accessible UI primitives.
- **`packages/config` (`@king-virtuous/config`)**: Shared TypeScript and ESLint configurations.
