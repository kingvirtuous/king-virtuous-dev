"use client";

import { useState } from "react";
import { ArrowUpRight, Layers, Palette } from "lucide-react";
import { cn } from "@king-virtuous/ui";
import {
  DESIGN_WORK_ITEMS,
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

  const showDesignGallery = activeCategory === "all" || activeCategory === "design_brand";

  return (
    <div className="space-y-10">
      {/* Category Filter Pills (no portfolio search per specification) */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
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

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className={cn(
              "group flex flex-col overflow-hidden rounded-[var(--kv-radius-lg)] border border-[var(--kv-border)] bg-[var(--kv-surface)] transition-transform duration-300 hover:-translate-y-1 hover:border-[var(--kv-border-strong)] hover:shadow-lg",
              project.featured && activeCategory === "all" && "lg:col-span-1",
            )}
          >
            {/* Visual Preview Header (screenshot asset slot) */}
            <div
              className="relative flex h-44 flex-col justify-between overflow-hidden p-5 text-white"
              style={{
                background: `linear-gradient(135deg, ${project.accentFrom}, ${project.accentTo})`,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-black/25 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                  {project.categoryLabel}
                </span>
                {project.featured ? (
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase backdrop-blur-sm">
                    Featured
                  </span>
                ) : null}
              </div>

              <div className="flex items-end justify-between gap-2">
                <div className="rounded-xl bg-black/20 px-3 py-2 backdrop-blur-sm">
                  <div className="flex items-center gap-1.5 text-xs text-white/90">
                    <Layers className="h-3.5 w-3.5" />
                    <span>Live web project</span>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-white/75">Screenshot slot</span>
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
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <span className="text-xs text-[var(--kv-text-muted)]">Case study in Phase 3</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Graphic Design & Brand Archive (shown in portfolio only, not as a standalone service) */}
      {showDesignGallery ? (
        <div className="rounded-[var(--kv-radius-lg)] border border-[var(--kv-border)] bg-[var(--kv-bg-subtle)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[image:var(--kv-gradient-brand-soft)] text-[var(--kv-accent-primary)]">
                <Palette className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold">Graphic Design & Brand Archive</h3>
                <p className="text-xs text-[var(--kv-text-muted)]">
                  Visual identities, logos, and campaign creatives (image assets ready to attach)
                </p>
              </div>
            </div>
            <a
              href="https://vicgraphics.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--kv-accent-secondary)] hover:underline"
            >
              <span>View VicGraphics Archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {DESIGN_WORK_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[var(--kv-border)] bg-[var(--kv-surface)] p-3.5 transition-colors hover:border-[var(--kv-border-strong)]"
              >
                <p className="text-xs font-semibold text-[var(--kv-text)]">{item.title}</p>
                <p className="mt-1 text-[11px] text-[var(--kv-text-muted)]">{item.discipline}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
