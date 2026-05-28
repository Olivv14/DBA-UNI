"use client";

import { useUiStore } from "@/lib/stores";

export function TopBar() {
  const setCommandOpen = useUiStore((s) => s.setCommandOpen);

  return (
    <header className="bg-surface border-b border-outline-variant flex justify-between items-center w-full px-4 md:px-6 h-16 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          className="flex items-center gap-2 text-on-surface-variant hover:bg-surface-container-high transition-colors p-2 rounded"
        >
          <span className="material-symbols-outlined text-xl">search</span>
          <span className="text-xs hidden sm:inline text-on-surface-variant">Search… ⌘K</span>
        </button>
        <span className="font-semibold tracking-tight text-on-surface hidden md:block">Zenbytes</span>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center hover:bg-surface-container-high">
          <span className="material-symbols-outlined text-on-surface-variant text-sm">notifications</span>
        </button>
        <div className="w-8 h-8 rounded-full bg-primary-container border border-outline-variant flex items-center justify-center text-on-primary-container text-xs font-semibold">
          A
        </div>
      </div>
    </header>
  );
}
