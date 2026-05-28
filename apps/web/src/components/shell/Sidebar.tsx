"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@zenbytes/shared";

const icons: Record<string, string> = {
  dashboard: "dashboard",
  inventory_2: "inventory_2",
  point_of_sale: "point_of_sale",
  build: "build",
  group: "group",
  badge: "badge",
  account_balance: "account_balance",
};

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="hidden lg:flex flex-col fixed left-0 top-0 z-40 h-screen w-64 border-r border-outline-variant bg-surface-container-low">
      <div className="p-4 border-b border-outline-variant flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-primary font-semibold">Z</div>
        <div>
          <h2 className="text-sm font-bold text-primary">Zenbytes ERP</h2>
          <p className="text-xs text-on-surface-variant">Operational Zen</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-0.5">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 font-medium px-4 py-3 transition-all ${
                active
                  ? "text-primary font-bold border-l-2 border-primary bg-surface-container-high"
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              <span className={`material-symbols-outlined text-xl ${active ? "fill" : ""}`}>
                {icons[item.icon]}
              </span>
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
