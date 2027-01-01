# King Virtuous

Personal brand website and private single-administrator freelance business management platform.

> **Current Phase:** Phase 1 — Project Foundation (see [`KING_VIRTUOUS_PROJECT_CONTEXT.md`](./KING_VIRTUOUS_PROJECT_CONTEXT.md)).

## Monorepo Structure

```text
king-virtuous-dev/
├── apps/
│   ├── web/                # Next.js App Router + vinext + Tailwind CSS v4 (Cloudflare Workers)
│   └── api/                # Hono API (Cloudflare Workers)
├── packages/
│   ├── config/             # Shared TypeScript and ESLint configs
│   ├── database/           # Drizzle ORM schema, migrations, Neon serverless client
│   ├── shared/             # Shared constants, Zod schemas, exact money utilities
│   └── ui/                 # Shared design tokens and UI primitives
├── docs/                   # Architecture, decisions, and operational guides
├── legacy/                 # Preserved original static HTML/CSS/JS site
└── KING_VIRTUOUS_PROJECT_CONTEXT.md
```

## Prerequisites

- **Node.js** `>= 20` (developed on `v26.13.1`)
- **npm** `>= 10` (pinned via `packageManager` to `npm@11.20.0`)
- **Cloudflare account** (free Workers tier)
- **Neon PostgreSQL account** (free tier)

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment templates (never commit `.env` or `.dev.vars`):
   - `packages/database/.env.example` -> `packages/database/.env`
   - `apps/api/.dev.vars.example` -> `apps/api/.dev.vars`
   - `apps/web/.env.example` -> `apps/web/.env.local`
3. Verify the workspace:
   ```bash
   npm run typecheck
   npm run lint
   npm run test
   npm run build
   ```
4. Start local development servers:
   ```bash
   npm run dev:api
   npm run dev:web
   ```

See [Local Development Guide](./docs/operations/local-development.md) for detailed instructions, database migrations, and Cloudflare deployment steps.
