"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [stage, setStage] = useState<"credentials" | "two-factor">("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [useBackupCode, setUseBackupCode] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (stage === "credentials") {
        const result = await authClient.signIn.email({ email, password });
        if (result.error) {
          setError(result.error.message ?? "Sign-in failed.");
        } else if (
          result.data &&
          "twoFactorRedirect" in result.data &&
          result.data.twoFactorRedirect
        ) {
          setStage("two-factor");
        } else {
          router.replace("/admin");
          router.refresh();
        }
        return;
      }

      const result = useBackupCode
        ? await authClient.twoFactor.verifyBackupCode({ code: code.trim(), trustDevice: false })
        : await authClient.twoFactor.verifyTotp({ code: code.trim(), trustDevice: false });

      if (result.error) {
        setError(result.error.message ?? "The verification code was not accepted.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Unable to reach the authentication service. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center bg-white px-6 py-16 text-slate-900">
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-medium text-slate-500">King Virtuous · Private workspace</p>
        <h1 className="mt-3 text-2xl font-bold">
          {stage === "credentials" ? "Admin sign in" : "Verify your identity"}
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {stage === "credentials"
            ? "Sign in with the owner account. Public registration is disabled."
            : "Enter a code from your authenticator app or use one of your recovery codes."}
        </p>

        <form className="mt-6 space-y-4" onSubmit={submit}>
          {stage === "credentials" ? (
            <>
              <label className="block text-sm font-medium">
                Email
                <input
                  autoComplete="username"
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2"
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  type="email"
                  value={email}
                />
              </label>
              <label className="block text-sm font-medium">
                Password
                <input
                  autoComplete="current-password"
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2"
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  type="password"
                  value={password}
                />
              </label>
            </>
          ) : (
            <>
              <label className="block text-sm font-medium">
                {useBackupCode ? "Recovery code" : "Authenticator code"}
                <input
                  autoComplete="one-time-code"
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2"
                  inputMode={useBackupCode ? "text" : "numeric"}
                  onChange={(event) => setCode(event.target.value)}
                  required
                  value={code}
                />
              </label>
              <button
                className="text-sm font-medium text-slate-700 underline"
                onClick={() => {
                  setUseBackupCode(!useBackupCode);
                  setCode("");
                  setError("");
                }}
                type="button"
              >
                {useBackupCode ? "Use an authenticator code" : "Use a recovery code"}
              </button>
            </>
          )}

          {error && (
            <p aria-live="polite" className="text-sm text-red-700">
              {error}
            </p>
          )}
          <button
            className="w-full rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white disabled:opacity-60"
            disabled={submitting}
            type="submit"
          >
            {submitting ? "Please wait…" : stage === "credentials" ? "Sign in" : "Verify"}
          </button>
        </form>

        <Link className="mt-6 inline-block text-sm text-slate-600 underline" href="/">
          Back to the public site
        </Link>
      </section>
    </main>
  );
}
