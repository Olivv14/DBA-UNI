"use client";

import { useEffect, useState } from "react";

export function KeyboardShortcuts() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "?" && !e.metaKey && !e.ctrlKey) {
        const target = e.target as HTMLElement;
        if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") return;
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
      <div className="relative bg-surface-container-high border border-outline-variant rounded-lg p-6 max-w-sm w-full">
        <h2 className="text-lg font-semibold mb-4">Keyboard shortcuts</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt>Command palette</dt><dd className="font-mono-data">⌘K</dd></div>
          <div className="flex justify-between"><dt>Shortcuts help</dt><dd className="font-mono-data">?</dd></div>
        </dl>
        <button type="button" onClick={() => setOpen(false)} className="mt-4 text-sm text-primary">Close</button>
      </div>
    </div>
  );
}
