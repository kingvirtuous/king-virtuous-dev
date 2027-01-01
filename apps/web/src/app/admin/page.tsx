"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";

interface TwoFactorSetup {
  totpURI: string;
  backupCodes: string[];
}

export default function AdminPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [access, setAccess] = useState<"checking" | "setup" | "allowed">("checking");
  const [setup, setSetup] = useState<TwoFactorSetup | null>(null);
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isPending) return;
    if (!session) {
      router.replace("/admin/login");
      return;
    }
    if (!session.user.twoFactorEnabled) {
      setAccess("setup");
      return;
    }

    let active = true;
    fetch("/api/admin/session", { credentials: "same-origin", cache: "no-store" })
      .then((response) => {
        if (!active) return;
        if (response.status === 401) {
          router.replace("/admin/login");
        } else if (response.status === 403) {
          setAccess("setup");
        } else if (response.ok) {
          setAccess("allowed");
        } else {
          setError("The admin session could not be verified. Try signing in again.");
        }
      })
      .catch(() => {
        if (active) setError("The authentication service is unavailable. Try again.");
      });

    return () => {
      active = false;
    };
  }, [isPending, router, session]);

  async function beginSetup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const result = await authClient.twoFactor.enable({ password, method: "totp" });
      if (result.error) {
        setError(result.error.message ?? "Could not start authenticator setup.");
      } else if (result.data?.method === "totp") {
        setSetup({ totpURI: result.data.totpURI, backupCodes: result.data.backupCodes });
      }
    } catch {
      setError("Unable to reach the authentication service. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function verifySetup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const result = await authClient.twoFactor.verifyTotp({
        code: code.trim(),
        trustDevice: false,
      });
      if (result.error) {
        setError(result.error.message ?? "The authenticator code was not accepted.");
        return;
      }

      window.location.assign("/admin");
    } catch {
      setError("Unable to reach the authentication service. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function signOut() {
    await authClient.signOut();
    router.replace("/admin/login");
  }

  const loading = isPending || !session || access === "checking";

  return (
    <main
      data-theme="light"
      className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center bg-white px-6 py-16 text-slate-900"
    >
      <div className="rounded-[var(--kv-radius-lg)] border border-[var(--kv-border)] bg-white p-8 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          Private Admin Workspace
        </span>
        <h1 className="mt-4 text-2xl font-bold tracking-tight">King Virtuous Admin</h1>

        {loading && <p className="mt-3 text-sm text-slate-600">Verifying your session…</p>}

        {access === "setup" && session && (
          <section className="mt-4 space-y-4">
            <p className="text-sm leading-relaxed text-slate-600">
              Set up an authenticator app before accessing the admin workspace. Save the recovery
              codes somewhere private; they will only be shown during setup.
            </p>
            {!setup ? (
              <form className="space-y-4" onSubmit={beginSetup}>
                <label className="block text-sm font-medium">
                  Confirm your password
                  <input
                    autoComplete="current-password"
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2"
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    type="password"
                    value={password}
                  />
                </label>
                <button
                  className="rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white disabled:opacity-60"
                  disabled={submitting}
                  type="submit"
                >
                  {submitting ? "Preparing…" : "Set up authenticator"}
                </button>
              </form>
            ) : (
              <form className="space-y-4" onSubmit={verifySetup}>
                <div>
                  <p className="text-sm font-semibold">Add this setup URI to your authenticator</p>
                  <code className="mt-2 block break-all rounded-lg bg-slate-100 p-3 text-xs">
                    {setup.totpURI}
                  </code>
                </div>
                <div>
                  <p className="text-sm font-semibold">Recovery codes</p>
                  <ul className="mt-2 grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-3 font-mono text-sm">
                    {setup.backupCodes.map((backupCode) => (
                      <li key={backupCode}>{backupCode}</li>
                    ))}
                  </ul>
                </div>
                <label className="block text-sm font-medium">
                  Enter the code from your authenticator
                  <input
                    autoComplete="one-time-code"
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2"
                    inputMode="numeric"
                    onChange={(event) => setCode(event.target.value)}
                    required
                    value={code}
                  />
                </label>
                <button
                  className="rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white disabled:opacity-60"
                  disabled={submitting}
                  type="submit"
                >
                  {submitting ? "Verifying…" : "Finish setup"}
                </button>
              </form>
            )}
          </section>
        )}

        {access === "allowed" && session && (
          <section className="mt-4">
            <p className="text-sm leading-relaxed text-slate-600">
              Signed in as {session.user.email}. Authentication and two-factor checks are active.
              Business management features will be added in a later phase.
            </p>
            <button
              className="mt-5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold"
              onClick={signOut}
              type="button"
            >
              Sign out
            </button>
          </section>
        )}

        {error && (
          <p aria-live="polite" className="mt-4 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="mt-6">
          <Link className="text-sm text-slate-600 underline" href="/">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
