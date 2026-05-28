import { cn } from "../lib/cn";

type Variant = "success" | "warning" | "error" | "neutral";

const variants: Record<Variant, string> = {
  success: "bg-[color-mix(in_srgb,var(--secondary-container)_30%,transparent)] text-[var(--secondary)] border-[color-mix(in_srgb,var(--secondary-container)_50%,transparent)]",
  warning: "bg-[color-mix(in_srgb,var(--tertiary-container)_30%,transparent)] text-[var(--tertiary)] border-[color-mix(in_srgb,var(--tertiary)_20%,transparent)]",
  error: "bg-[color-mix(in_srgb,var(--error-container)_40%,transparent)] text-[var(--on-error-container)] border-[color-mix(in_srgb,var(--error-container)_50%,transparent)]",
  neutral: "bg-[var(--surface-container-highest)] text-[var(--on-surface-variant)] border-[var(--outline-variant)]",
};

interface StatusBadgeProps {
  children: React.ReactNode;
  variant?: Variant;
  icon?: React.ReactNode;
  className?: string;
}

export function StatusBadge({ children, variant = "neutral", icon, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium border",
        variants[variant],
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
}
