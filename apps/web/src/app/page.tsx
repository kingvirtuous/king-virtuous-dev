import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { BUSINESS_TIMEZONE } from "@king-virtuous/shared";
import { BrandLogo } from "@/components/brand-logo";
import { FloatingActions } from "@/components/floating-actions";
import { FloatingNavbar } from "@/components/floating-navbar";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { QuickContactCard } from "@/components/quick-contact-card";
import {
  DRAFT_PROCESS_STEPS,
  INSIGHT_CATEGORIES,
  NAV_ITEMS,
  OWNER_PROFILE,
  SERVICE_OFFERINGS,
  TECHNOLOGY_GROUPS,
} from "@/data/landing-content";

export default function HomePage() {
  return (
    <div id="top" className="relative min-h-screen">
      <FloatingNavbar />

      <main>
        {/* 1. HERO / CREATIVE INTRODUCTION */}
        <section className="kv-bg-grid relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
          {/* Ambient pink & orange glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
            style={{ background: "var(--kv-gradient-brand)" }}
          />

          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--kv-border)] bg-[var(--kv-surface)] px-3.5 py-1.5 text-xs font-medium shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-[var(--kv-accent-primary)]" />
                <span>{OWNER_PROFILE.roleLabel}</span>
                <span className="text-[var(--kv-text-muted)]">·</span>
                <span className="text-[var(--kv-text-muted)]">Akure, Nigeria</span>
              </div>

              <h1 className="font-display mt-6 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Building <span className="kv-gradient-text">full-stack applications</span>, websites
                &amp; intuitive digital experiences.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--kv-text-muted)] sm:text-lg">
                {OWNER_PROFILE.heroSummary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-[image:var(--kv-gradient-brand)] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kv-focus-ring)]"
                >
                  <span>Explore Selected Work</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--kv-border-strong)] bg-[var(--kv-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--kv-text)] transition-colors hover:bg-[var(--kv-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kv-focus-ring)]"
                >
                  <span>Let&apos;s talk</span>
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[var(--kv-border)] pt-6 text-xs text-[var(--kv-text-muted)]">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[var(--kv-accent-primary)]" />
                  <span>{OWNER_PROFILE.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-[var(--kv-accent-secondary)]" />
                  <span>4 Selected Projects</span>
                </div>
              </div>
            </div>

            {/* Owner Visual Card / Portrait Slot (no fabricated photo) */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md rounded-[2rem] border border-[var(--kv-border)] bg-[var(--kv-surface)] p-6 shadow-xl">
                <div
                  className="flex aspect-[4/4.3] flex-col justify-between rounded-[1.5rem] p-6 text-white"
                  style={{ background: "var(--kv-gradient-brand)" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-black/20 px-3 py-1 font-mono text-[11px] backdrop-blur-sm">
                      KV // STUDIO
                    </span>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-medium backdrop-blur-sm">
                      Open to freelance
                    </span>
                  </div>

                  <div className="my-auto flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/45 bg-black/15 px-5 py-8 text-center backdrop-blur-xs">
                    <UserCheck className="h-9 w-9 text-white/90" />
                    <p className="font-display mt-3 text-base font-semibold">
                      King Virtuous Portrait Slot
                    </p>
                    <p className="mt-1 text-xs text-white/80">
                      Reserved for your real portrait image once added to the project assets.
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-white/90">
                    <span>Full-Stack Development</span>
                    <span>UI/UX Design</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT INTRODUCTION */}
        <section
          id="about"
          className="scroll-mt-24 border-t border-[var(--kv-border)] py-20 sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-wider text-[var(--kv-accent-primary)] uppercase">
                01 // About
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Bridging clean engineering with expressive visual design.
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[var(--kv-text-muted)] lg:col-span-7">
              {OWNER_PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
                <div className="rounded-[var(--kv-radius-md)] border border-[var(--kv-border)] bg-[var(--kv-bg-subtle)] p-4">
                  <p className="text-xs font-semibold text-[var(--kv-text)]">Academic Focus</p>
                  <p className="mt-1 text-sm text-[var(--kv-text-muted)]">
                    Data Science undergraduate at FUTA, Akure.
                  </p>
                </div>
                <div className="rounded-[var(--kv-radius-md)] border border-[var(--kv-border)] bg-[var(--kv-bg-subtle)] p-4">
                  <p className="text-xs font-semibold text-[var(--kv-text)]">Design + Code</p>
                  <p className="mt-1 text-sm text-[var(--kv-text-muted)]">
                    User-focused UI/UX, accessible interfaces, and responsive layouts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SELECTED PROJECTS */}
        <section
          id="work"
          className="scroll-mt-24 border-t border-[var(--kv-border)] bg-[var(--kv-bg-subtle)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-[var(--kv-accent-primary)] uppercase">
                  02 // Selected Work
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  Selected Projects
                </h2>
              </div>
              <p className="max-w-md text-sm text-[var(--kv-text-muted)]">
                Explore live previews of web applications, websites, and educational projects. Open
                any project to view the full experience.
              </p>
            </div>

            <PortfolioShowcase />
          </div>
        </section>

        {/* 4. SERVICES (Exact 5 Confirmed Groups) */}
        <section
          id="services"
          className="scroll-mt-24 border-t border-[var(--kv-border)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-[var(--kv-accent-secondary)] uppercase">
                  03 // Services
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  How I Can Help Your Project
                </h2>
              </div>
              <p className="max-w-md text-sm text-[var(--kv-text-muted)]">
                Focused web development services across five core areas — built mobile-first and
                tailored to your goals.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SERVICE_OFFERINGS.map((service) => (
                <div
                  key={service.id}
                  className="flex flex-col justify-between rounded-[var(--kv-radius-lg)] border border-[var(--kv-border)] bg-[var(--kv-surface)] p-6 transition-colors hover:border-[var(--kv-border-strong)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[var(--kv-accent-primary)]">
                        {service.number}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[image:var(--kv-gradient-brand)]" />
                    </div>
                    <h3 className="font-display mt-4 text-xl font-bold">{service.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--kv-text-muted)]">
                      {service.description}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[var(--kv-border)] pt-4 text-xs text-[var(--kv-text-muted)]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--kv-accent-secondary)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Direct Callout Card filling the 6th grid cell nicely */}
              <div
                className="flex flex-col justify-between rounded-[var(--kv-radius-lg)] p-6 text-white shadow-md"
                style={{ background: "var(--kv-gradient-brand)" }}
              >
                <div>
                  <span className="font-mono text-xs font-semibold tracking-wider uppercase text-white/80">
                    Custom Scope
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-bold">Need something tailored?</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    Share your goals and constraints — we will map out a realistic structure and
                    timeline together.
                  </p>
                </div>
                <a
                  href="#contact"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-slate-900 transition-transform hover:scale-[1.03]"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 5. WORKING PROCESS */}
        <section className="border-t border-[var(--kv-border)] bg-[var(--kv-bg-subtle)] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-[var(--kv-accent-primary)] uppercase">
                  04 // Working Process
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  From Idea to Verified Launch
                </h2>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--kv-border)] bg-[var(--kv-surface)] px-3 py-1 text-xs text-[var(--kv-text-muted)]">
                <Compass className="h-3.5 w-3.5 text-[var(--kv-accent-secondary)]" />
                <span>Draft workflow — copy editable via Phase 6 CMS</span>
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {DRAFT_PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-[var(--kv-radius-lg)] border border-[var(--kv-border)] bg-[var(--kv-surface)] p-6"
                >
                  <span className="kv-gradient-text font-display text-2xl font-bold">
                    {item.step}
                  </span>
                  <h3 className="font-display mt-3 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--kv-text-muted)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. TECHNOLOGIES & TOOLS */}
        <section className="border-t border-[var(--kv-border)] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10">
              <p className="font-mono text-xs font-semibold tracking-wider text-[var(--kv-accent-secondary)] uppercase">
                05 // Technologies &amp; Tools
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Tools I Build &amp; Design With
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {TECHNOLOGY_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="rounded-[var(--kv-radius-lg)] border border-[var(--kv-border)] bg-[var(--kv-surface)] p-6"
                >
                  <h3 className="font-display text-lg font-bold">{group.label}</h3>
                  <p className="mt-1 text-xs text-[var(--kv-text-muted)]">{group.note}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--kv-border)] bg-[var(--kv-bg-subtle)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--kv-text)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FEATURED INSIGHTS */}
        <section
          id="insights"
          className="scroll-mt-24 border-t border-[var(--kv-border)] bg-[var(--kv-bg-subtle)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-[var(--kv-accent-primary)] uppercase">
                  06 // Insights
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  Writing &amp; Project Breakdowns
                </h2>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--kv-border)] bg-[var(--kv-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--kv-text-muted)]">
                <BookOpen className="h-3.5 w-3.5 text-[var(--kv-accent-primary)]" />
                <span>Articles publishing soon (Blog CMS in Phase 6)</span>
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {INSIGHT_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  className="rounded-[var(--kv-radius-md)] border border-[var(--kv-border)] bg-[var(--kv-surface)] p-5"
                >
                  <h3 className="font-display text-base font-bold">{category.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--kv-text-muted)]">
                    {category.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CONTACT CALL-TO-ACTION */}
        <section
          id="contact"
          className="scroll-mt-24 border-t border-[var(--kv-border)] py-20 sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-[var(--kv-accent-secondary)] uppercase">
                  07 // Contact
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  Let&apos;s build something clear, fast, and memorable.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--kv-text-muted)]">
                  Reach out via WhatsApp, email, LinkedIn, or the quick enquiry builder to discuss
                  your website or web application.
                </p>

                <div className="mt-8 space-y-3 text-sm">
                  <a
                    href={`mailto:${OWNER_PROFILE.email}`}
                    className="flex items-center justify-between rounded-[var(--kv-radius-md)] border border-[var(--kv-border)] bg-[var(--kv-bg-subtle)] px-4 py-3 transition-colors hover:border-[var(--kv-border-strong)]"
                  >
                    <span className="flex items-center gap-2.5 font-medium">
                      <Mail className="h-4 w-4 text-[var(--kv-accent-primary)]" />
                      <span>{OWNER_PROFILE.email}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--kv-text-muted)]" />
                  </a>

                  <a
                    href={OWNER_PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-[var(--kv-radius-md)] border border-[var(--kv-border)] bg-[var(--kv-bg-subtle)] px-4 py-3 transition-colors hover:border-[var(--kv-border-strong)]"
                  >
                    <span className="flex items-center gap-2.5 font-medium">
                      <MessageCircle className="h-4 w-4 text-[#16a34a]" />
                      <span>WhatsApp ({OWNER_PROFILE.phoneDisplay})</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--kv-text-muted)]" />
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {OWNER_PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--kv-border)] bg-[var(--kv-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--kv-text-muted)] transition-colors hover:border-[var(--kv-border-strong)] hover:text-[var(--kv-text)]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <QuickContactCard />
            </div>
          </div>
        </section>
      </main>

      {/* 9. FOOTER */}
      <footer className="border-t border-[var(--kv-border)] bg-[var(--kv-bg-subtle)] py-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 md:flex-row md:items-center">
          <div>
            <BrandLogo />
            <p className="mt-2 text-xs text-[var(--kv-text-muted)]">
              {OWNER_PROFILE.roleLabel} · {OWNER_PROFILE.location} · Timezone: {BUSINESS_TIMEZONE}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-xs font-medium">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[var(--kv-text-muted)] transition-colors hover:text-[var(--kv-text)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-[var(--kv-text-muted)]">
            &copy; 2026 {OWNER_PROFILE.brandName}. All rights reserved.
          </p>
        </div>
      </footer>

      <FloatingActions />
    </div>
  );
}
