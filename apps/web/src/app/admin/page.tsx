import Link from "next/link";
import { Button } from "@king-virtuous/ui";

/**
 * Phase 1 admin route stub (light-only theme by specification).
 * Authentication, MFA, and server-side route protection will be implemented in Phase 2.
 */
export default function AdminStubPage() {
  return (
    <main
      data-theme="light"
      className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center bg-white px-6 py-16 text-slate-900"
    >
      <div className="rounded-[var(--kv-radius-lg)] border border-[var(--kv-border)] bg-white p-8 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          Admin Workspace Stub (Light-Only)
        </span>
        <h1 className="mt-4 text-2xl font-bold tracking-tight">King Virtuous Admin</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          This route is a Phase 1 structural placeholder. No business data or private operations are
          exposed here. Phase 2 will add single-admin authentication, authenticator-app 2FA, and
          server-side session enforcement.
        </p>
        <div className="mt-6">
          <Link href="/">
            <Button variant="outline" size="sm">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
