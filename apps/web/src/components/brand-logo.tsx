import { cn } from "@king-virtuous/ui";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Creative geometric symbol + King Virtuous wordmark (Phase 3 draft brand mark).
 */
export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[image:var(--kv-gradient-brand)] shadow-sm">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-white"
        >
          <path
            d="M4 17L6.5 7L12 11.5L17.5 7L20 17H4Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="5" r="1.5" fill="currentColor" />
        </svg>
      </span>
      <span className="font-display text-sm font-bold tracking-tight sm:text-base">
        King <span className="kv-gradient-text">{compact ? "V." : "Virtuous"}</span>
      </span>
    </span>
  );
}
