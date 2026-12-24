"use client";

import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { Button } from "@king-virtuous/ui";
import { OWNER_PROFILE, SERVICE_OFFERINGS } from "@/data/landing-content";

export function QuickContactCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(SERVICE_OFFERINGS[0]?.title ?? "Business Websites");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const buildSummaryText = () => {
    const lines = [
      `Hello King Virtuous,`,
      ``,
      `Name: ${name || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
      `Project Type: ${projectType}`,
      timeline ? `Target Timeline: ${timeline}` : null,
      ``,
      `Project Brief:`,
      message || "(No details provided yet)",
    ].filter((line): line is string => line !== null);

    return lines.join("\n");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setFeedback("Please enter your name and a brief description of your project.");
      return;
    }

    const body = encodeURIComponent(buildSummaryText());
    const subject = encodeURIComponent(`Project Enquiry: ${projectType} — ${name.trim()}`);
    window.location.href = `mailto:${OWNER_PROFILE.email}?subject=${subject}&body=${body}`;
    setFeedback(
      "Opening your email client with your formatted enquiry. You can also send directly via WhatsApp below.",
    );
  };

  const whatsappPrefilledHref = `${OWNER_PROFILE.whatsappHref}?text=${encodeURIComponent(buildSummaryText())}`;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[var(--kv-radius-lg)] border border-[var(--kv-border)] bg-[var(--kv-surface)] p-6 shadow-sm sm:p-8"
      noValidate
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-xl font-bold">Start a Conversation</h3>
        <span className="rounded-full bg-[var(--kv-surface-muted)] px-3 py-1 text-[11px] font-medium text-[var(--kv-text-muted)]">
          Direct Mail / WhatsApp
        </span>
      </div>
      <p className="mt-1.5 text-sm text-[var(--kv-text-muted)]">
        Share a quick overview of what you need. Direct dashboard-saved enquiries &amp; attachment
        uploads will connect once the backend database is linked.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="block text-xs font-semibold text-[var(--kv-text)]">
            Your Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Adaobi Okafor"
            required
            className="mt-1.5 w-full rounded-[var(--kv-radius-md)] border border-[var(--kv-border)] bg-[var(--kv-bg)] px-3.5 py-2.5 text-sm text-[var(--kv-text)] outline-none focus:border-[var(--kv-accent-primary)]"
          />
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-xs font-semibold text-[var(--kv-text)]">
            Email Address
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-[var(--kv-radius-md)] border border-[var(--kv-border)] bg-[var(--kv-bg)] px-3.5 py-2.5 text-sm text-[var(--kv-text)] outline-none focus:border-[var(--kv-accent-primary)]"
          />
        </div>

        <div>
          <label htmlFor="enquiry-type" className="block text-xs font-semibold text-[var(--kv-text)]">
            Project Type
          </label>
          <select
            id="enquiry-type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="mt-1.5 w-full rounded-[var(--kv-radius-md)] border border-[var(--kv-border)] bg-[var(--kv-bg)] px-3.5 py-2.5 text-sm text-[var(--kv-text)] outline-none focus:border-[var(--kv-accent-primary)]"
          >
            {SERVICE_OFFERINGS.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-timeline"
            className="block text-xs font-semibold text-[var(--kv-text)]"
          >
            Optional Timeline
          </label>
          <input
            id="enquiry-timeline"
            type="text"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            placeholder="e.g. 4–6 weeks"
            className="mt-1.5 w-full rounded-[var(--kv-radius-md)] border border-[var(--kv-border)] bg-[var(--kv-bg)] px-3.5 py-2.5 text-sm text-[var(--kv-text)] outline-none focus:border-[var(--kv-accent-primary)]"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="enquiry-brief" className="block text-xs font-semibold text-[var(--kv-text)]">
          Project Description *
        </label>
        <textarea
          id="enquiry-brief"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your goals, pages or features needed, and any reference links..."
          required
          className="mt-1.5 w-full rounded-[var(--kv-radius-md)] border border-[var(--kv-border)] bg-[var(--kv-bg)] px-3.5 py-2.5 text-sm text-[var(--kv-text)] outline-none focus:border-[var(--kv-accent-primary)]"
        />
      </div>

      {feedback ? (
        <p role="status" className="mt-3 text-xs font-medium text-[var(--kv-accent-primary)]">
          {feedback}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3">
        <Button type="submit" variant="primary" size="md">
          <Send className="h-4 w-4" />
          <span>Send via Email</span>
        </Button>

        <a
          href={whatsappPrefilledHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-[var(--kv-radius-md)] border border-[var(--kv-border)] bg-[var(--kv-surface)] px-4 text-sm font-medium text-[var(--kv-text)] transition-colors hover:bg-[var(--kv-surface-muted)]"
        >
          <MessageCircle className="h-4 w-4 text-[#16a34a]" />
          <span>Send via WhatsApp</span>
        </a>

        <a
          href={`mailto:${OWNER_PROFILE.email}`}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-[var(--kv-radius-md)] px-3 text-sm font-medium text-[var(--kv-text-muted)] hover:text-[var(--kv-text)]"
        >
          <Mail className="h-4 w-4" />
          <span>{OWNER_PROFILE.email}</span>
        </a>
      </div>
    </form>
  );
}
