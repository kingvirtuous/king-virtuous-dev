"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { cn } from "@king-virtuous/ui";
import { NAV_ITEMS } from "@/data/landing-content";
import { BrandLogo } from "./brand-logo";

export function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const current =
      document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    setTheme(current);

    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("kv-theme", next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "pointer-events-auto flex w-full items-center justify-between rounded-full border border-[var(--kv-border)] bg-[var(--kv-surface-glass)] backdrop-blur-md transition-all duration-300",
          scrolled ? "max-w-3xl px-4 py-2 shadow-lg" : "max-w-5xl px-5 py-3 shadow-sm",
        )}
      >
        <a
          href="#top"
          className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kv-focus-ring)]"
        >
          <BrandLogo compact={scrolled} />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[var(--kv-text-muted)] transition-colors hover:bg-[var(--kv-surface-muted)] hover:text-[var(--kv-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kv-focus-ring)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--kv-border)] bg-[var(--kv-surface)] text-[var(--kv-text)] transition-colors hover:bg-[var(--kv-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kv-focus-ring)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            className="hidden rounded-full bg-[image:var(--kv-gradient-brand)] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kv-focus-ring)] sm:inline-flex"
          >
            Let&apos;s talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--kv-border)] bg-[var(--kv-surface)] text-[var(--kv-text)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen ? (
        <div className="pointer-events-auto fixed inset-x-4 top-20 z-40 rounded-3xl border border-[var(--kv-border)] bg-[var(--kv-surface)] p-5 shadow-xl md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-[var(--kv-text)] transition-colors hover:bg-[var(--kv-surface-muted)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex w-full items-center justify-center rounded-full bg-[image:var(--kv-gradient-brand)] px-5 py-3 text-sm font-semibold text-white"
          >
            Let&apos;s talk
          </a>
        </div>
      ) : null}
    </header>
  );
}
