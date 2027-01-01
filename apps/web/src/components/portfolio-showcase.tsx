"use client";

import { useState } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import { cn } from "@king-virtuous/ui";
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
} from "@/data/landing-content";

export function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("all");

  const filteredProjects =
    activeCategory === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <div className="space-y-10">
      <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {PORTFOLIO_FILTERS.map((filter) => {
          const isActive = activeCategory === filter.id;
          return (
            <button
              key={filter.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveCategory(filter.id)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kv-focus-ring)]",
                isActive
                  ? "bg-[image:var(--kv-gradient-brand)] text-white shadow-sm"
                  : "border border-[var(--kv-border)] bg-[var(--kv-surface)] text-[var(--kv-text-muted)] hover:border-[var(--kv-border-strong)] hover:text-[var(--kv-text)]",
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-[var(--kv-radius-lg)] border border-[var(--kv-border)] bg-[var(--kv-surface)] transition-transform duration-300 hover:-translate-y-1 hover:border-[var(--kv-border-strong)] hover:shadow-lg"
          >
            <div
              className="flex items-center justify-between gap-2 px-5 py-3 text-white"
              style={{
                background: `linear-gradient(135deg, ${project.accentFrom}, ${project.accentTo})`,
              }}
            >
              <span className="rounded-full bg-black/25 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                {project.categoryLabel}
              </span>
              {project.featured ? (
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase backdrop-blur-sm">
                  Featured
                </span>
              ) : null}
            </div>

            <div className="relative h-72 overflow-hidden bg-[var(--kv-bg-subtle)] sm:h-80 lg:h-[360px]">
              <iframe
                src={project.liveUrl}
                title={`${project.title} live website preview`}
                loading="lazy"
                referrerPolicy="no-referrer"
                sandbox="allow-forms allow-popups allow-same-origin allow-scripts"
                className="h-full w-full border-0 bg-white"
              />
              <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                <Layers className="h-3.5 w-3.5" />
                <span>Interactive preview</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-[var(--kv-text)]">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--kv-text-muted)]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[var(--kv-surface-muted)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--kv-text-muted)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--kv-border)] pt-4">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--kv-accent-primary)] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kv-focus-ring)]"
                >
                  <span>Open full project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <span className="text-xs text-[var(--kv-text-muted)]">Case study in Phase 3</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
