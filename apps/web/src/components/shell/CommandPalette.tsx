"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useUiStore } from "@/lib/stores";
import { NAV_ITEMS } from "@zenbytes/shared";

const actions = [
  { label: "Receive Stock", href: "/inventory/receive" },
  { label: "New Repair Ticket", href: "/repairs?new=1" },
  { label: "New Sale", href: "/sales/new" },
  { label: "Stock Transfer", href: "/inventory/transfers" },
];

export function CommandPalette() {
  const open = useUiStore((s) => s.commandOpen);
  const setOpen = useUiStore((s) => s.setCommandOpen);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="fixed inset-0 bg-black/60" onClick={() => setOpen(false)} />
      <Command
        className="fixed left-1/2 top-[20%] -translate-x-1/2 w-full max-w-lg bg-surface-container-high border border-outline-variant rounded-lg shadow-2xl overflow-hidden"
        label="Command palette"
      >
        <Command.Input
          placeholder="Search modules, actions…"
          className="w-full px-4 py-3 bg-transparent border-b border-outline-variant text-on-surface text-sm outline-none"
        />
        <Command.List className="max-h-80 overflow-y-auto p-2">
          <Command.Empty className="py-6 text-center text-sm text-on-surface-variant">No results.</Command.Empty>
          <Command.Group heading="Navigate" className="text-[11px] uppercase text-on-surface-variant px-2 py-1">
            {NAV_ITEMS.map((item) => (
              <Command.Item
                key={item.href}
                value={item.label}
                onSelect={() => { router.push(item.href); setOpen(false); }}
                className="flex items-center gap-2 px-3 py-2 rounded text-sm text-on-surface cursor-pointer aria-selected:bg-surface-container"
              >
                {item.label}
              </Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading="Actions" className="text-[11px] uppercase text-on-surface-variant px-2 py-1 mt-2">
            {actions.map((a) => (
              <Command.Item
                key={a.href}
                value={a.label}
                onSelect={() => { router.push(a.href); setOpen(false); }}
                className="px-3 py-2 rounded text-sm text-on-surface cursor-pointer aria-selected:bg-surface-container"
              >
                {a.label}
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
