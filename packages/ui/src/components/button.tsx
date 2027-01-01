import type { ButtonHTMLAttributes } from "react";
import { cn } from "../utils/cn.js";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[image:var(--kv-gradient-brand)] text-white shadow-sm hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kv-focus-ring)]",
  secondary:
    "bg-[var(--kv-surface-muted)] text-[var(--kv-text)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kv-focus-ring)]",
  outline:
    "border border-[var(--kv-border)] bg-[var(--kv-surface)] text-[var(--kv-text)] hover:bg-[var(--kv-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kv-focus-ring)]",
  ghost:
    "bg-transparent text-[var(--kv-text)] hover:bg-[var(--kv-surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kv-focus-ring)]",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-8 px-3 text-xs rounded-[var(--kv-radius-sm)]",
  md: "h-10 px-4 text-sm rounded-[var(--kv-radius-md)]",
  lg: "h-11 px-6 text-base rounded-[var(--kv-radius-pill)]",
};

/**
 * Accessible shared button primitive.
 */
export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-opacity disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
