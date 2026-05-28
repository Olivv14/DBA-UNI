"use client";

import { cn } from "../lib/cn";

export interface FilterChip {
  id: string;
  label: string;
  active?: boolean;
  onRemove?: () => void;
}

interface FilterBarProps {
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  chips?: FilterChip[];
  onChipClick?: (id: string) => void;
  children?: React.ReactNode;
  className?: string;
}

export function FilterBar({
  searchPlaceholder = "Search...",
  searchValue = "",
  onSearchChange,
  chips = [],
  onChipClick,
  children,
  className,
}: FilterBarProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="bg-[var(--surface)] border border-[var(--outline-variant)] rounded-lg p-1 flex flex-col md:flex-row gap-2 items-center">
        <div className="relative w-full md:flex-1 md:max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--on-surface-variant)] text-sm">⌕</span>
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full bg-transparent border-none text-sm text-[var(--on-surface)] placeholder:text-[var(--on-surface-variant)] pl-9 pr-4 py-2 focus:outline-none"
          />
        </div>
        {chips.length > 0 && (
          <>
            <div className="hidden md:block w-px h-6 bg-[var(--outline-variant)]" />
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 px-2 w-full md:w-auto">
              {chips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => onChipClick?.(chip.id)}
                  className={cn(
                    "flex items-center gap-1 border rounded px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors",
                    chip.active
                      ? "border-[var(--outline-variant)] bg-[var(--surface-container-high)] text-[var(--on-surface)]"
                      : "border-[var(--outline-variant)] text-[var(--on-surface)] hover:bg-[var(--surface-container)]"
                  )}
                >
                  {chip.label}
                  {chip.onRemove && (
                    <span
                      role="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        chip.onRemove?.();
                      }}
                      className="text-[var(--on-surface-variant)] hover:text-[var(--on-surface)]"
                    >
                      ×
                    </span>
                  )}
                </button>
              ))}
            </div>
          </>
        )}
        {children}
      </div>
    </div>
  );
}
