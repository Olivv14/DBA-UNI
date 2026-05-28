"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/dashboard", label: "Home", icon: "dashboard" },
  { href: "/inventory", label: "Stock", icon: "inventory_2" },
  { href: "/sales", label: "Sales", icon: "point_of_sale" },
  { href: "/repairs", label: "Fixes", icon: "build" },
  { href: "/financials", label: "Finance", icon: "payments" },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 lg:hidden px-2 bg-surface-container border-t border-outline-variant rounded-t-xl">
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(item.href + "/");
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center py-2 px-3 transition-colors ${
              active ? "text-primary bg-primary-container/20 rounded-full px-4" : "text-on-surface-variant"
            }`}
          >
            <span className={`material-symbols-outlined text-2xl ${active ? "fill" : ""}`}>{item.icon}</span>
            <span className="text-[11px] mt-0.5 font-medium">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
