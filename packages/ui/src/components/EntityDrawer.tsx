"use client";

import { cn } from "../lib/cn";

interface EntityDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: "md" | "lg" | "xl";
}

export function EntityDrawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  width = "lg",
}: EntityDrawerProps) {
  const widths = { md: "max-w-md", lg: "max-w-lg", xl: "max-w-2xl" };

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} aria-hidden />
      <aside
        className={cn(
          "fixed right-0 top-0 h-full w-full z-50 flex flex-col",
          "bg-[var(--surface-container-low)] border-l border-[var(--outline-variant)]",
          widths[width]
        )}
      >
        <header className="flex items-start justify-between p-4 border-b border-[var(--outline-variant)]">
          <div>
            <h2 className="text-lg font-semibold text-[var(--on-surface)]">{title}</h2>
            {subtitle && <p className="text-sm text-[var(--on-surface-variant)] mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded hover:bg-[var(--surface-container-high)] text-[var(--on-surface-variant)]"
            aria-label="Close"
          >
            ✕
          </button>
        </header>
        <div className="flex-1 overflow-y-auto p-4">{children}</div>
        {footer && (
          <footer className="p-4 border-t border-[var(--outline-variant)] flex gap-2 justify-end">
            {footer}
          </footer>
        )}
      </aside>
    </>
  );
}
