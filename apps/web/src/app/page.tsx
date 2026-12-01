import Link from "next/link";
import { BUSINESS_TIMEZONE, DEFAULT_REPORTING_CURRENCY } from "@king-virtuous/shared";
import { Button } from "@king-virtuous/ui";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-16">
      <div className="rounded-[var(--kv-radius-lg)] border border-[var(--kv-border)] bg-[var(--kv-surface)] p-8 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-[var(--kv-surface-muted)] px-3 py-1 text-xs font-medium text-[var(--kv-accent-primary)]">
          Phase 1 Foundation
        </span>

        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          King Virtuous Platform
        </h1>

        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--kv-text-muted)]">
          Monorepo, design tokens, Hono API, and Next.js App Router runtime foundation. Public
          brand pages will be implemented in Phase 3 after authentication and security (Phase 2).
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-[var(--kv-radius-md)] bg-[var(--kv-bg-subtle)] p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[var(--kv-text-muted)]">Business Timezone</dt>
            <dd className="mt-1 font-medium">{BUSINESS_TIMEZONE}</dd>
          </div>
          <div>
            <dt className="text-[var(--kv-text-muted)]">Default Reporting Currency</dt>
            <dd className="mt-1 font-medium">{DEFAULT_REPORTING_CURRENCY}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/admin">
            <Button variant="primary" size="md">
              Admin Stub
            </Button>
          </Link>
          <a href="/api/health">
            <Button variant="outline" size="md">
              Web Health Endpoint
            </Button>
          </a>
        </div>
      </div>
    </main>
  );
}
