import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 py-16 text-center">
      <BrandLogo />
      <p className="mt-8 font-mono text-sm font-semibold text-[var(--kv-accent-primary)]">404</p>
      <h1 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[var(--kv-text-muted)]">
        The page you are looking for does not exist or has moved. Return to the main portfolio to
        explore projects, services, and contact options.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[image:var(--kv-gradient-brand)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Homepage</span>
      </Link>
    </main>
  );
}
