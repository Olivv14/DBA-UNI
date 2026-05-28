"use client";

import Link from "next/link";
import { PageHeader } from "@zenbytes/ui";
import { useDashboard } from "@/hooks/useApi";

export default function DashboardPage() {
  const { data, isLoading } = useDashboard();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-32 rounded-lg bg-surface-container animate-pulse" />
        ))}
      </div>
    );
  }

  const d = data as {
    revenueToday: number;
    profitToday: number;
    lowStockAlerts: { id: string; name: string; sku: string; qty: number }[];
    repairBottlenecks: number;
    delayedShipments: number;
    liveSalesFeed: { id: string; saleNumber: string; totalAmount: string; customer?: { name: string }; createdAt: string }[];
    warehouseMovements: { type: string; quantity: number; product: { name: string } }[];
    technicianUtilization: { technicianId: string; _count: number }[];
    employeeActivity: { action: string; entityType: string; user?: { name: string }; createdAt: string }[];
    forecastNextMonth: number;
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Executive Dashboard"
        subtitle="What is happening in the company right now."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Revenue today" value={`$${d?.revenueToday?.toLocaleString() ?? 0}`} href="/sales" />
        <MetricCard label="Profit today" value={`$${d?.profitToday?.toLocaleString() ?? 0}`} href="/financials" />
        <MetricCard label="Repair bottlenecks" value={String(d?.repairBottlenecks ?? 0)} href="/repairs?tab=awaiting-parts" alert />
        <MetricCard label="Supplier delays" value={String(d?.delayedShipments ?? 0)} href="/suppliers" alert />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Widget title="Low stock alerts" href="/inventory?stockStatus=low">
          {d?.lowStockAlerts?.length === 0 ? (
            <p className="text-sm text-on-surface-variant">All SKUs above threshold.</p>
          ) : (
            <ul className="space-y-2">
              {d?.lowStockAlerts?.slice(0, 5).map((a) => (
                <li key={a.id} className="flex justify-between text-sm">
                  <Link href={`/inventory/${a.id}`} className="hover:text-primary truncate">{a.name}</Link>
                  <span className="text-error font-mono-data shrink-0 ml-2">{a.qty} left</span>
                </li>
              ))}
            </ul>
          )}
        </Widget>

        <Widget title="Live sales feed" href="/sales">
          <ul className="space-y-2">
            {d?.liveSalesFeed?.slice(0, 6).map((s) => (
              <li key={s.id} className="flex justify-between text-sm">
                <Link href={`/sales/${s.id}`} className="hover:text-primary">{s.customer?.name ?? s.saleNumber}</Link>
                <span className="font-mono-data text-on-surface-variant">${Number(s.totalAmount).toFixed(0)}</span>
              </li>
            ))}
          </ul>
        </Widget>

        <Widget title="Warehouse movement (24h)" href="/inventory/transfers">
          <ul className="space-y-2">
            {d?.warehouseMovements?.map((m, i) => (
              <li key={i} className="text-sm flex justify-between">
                <span className="truncate">{m.product.name}</span>
                <span className="font-mono-data text-on-surface-variant">{m.type} {m.quantity}</span>
              </li>
            ))}
          </ul>
        </Widget>

        <Widget title="Employee activity" href="/employees">
          <ul className="space-y-2">
            {d?.employeeActivity?.map((a, i) => (
              <li key={i} className="text-xs text-on-surface-variant">
                <span className="text-on-surface">{a.user?.name ?? "System"}</span> — {a.action} {a.entityType}
                <time className="block font-mono-data">{new Date(a.createdAt).toLocaleTimeString()}</time>
              </li>
            ))}
          </ul>
        </Widget>
      </div>

      <div className="border border-outline-variant rounded-lg p-4 bg-surface-container">
        <p className="text-[11px] uppercase text-on-surface-variant">Revenue forecast (next month)</p>
        <p className="text-2xl font-semibold font-mono-data text-on-surface mt-1">${d?.forecastNextMonth?.toLocaleString() ?? 0}</p>
      </div>
    </div>
  );
}

function MetricCard({ label, value, href, alert }: { label: string; value: string; href: string; alert?: boolean }) {
  return (
    <Link
      href={href}
      className={`block border rounded-lg p-4 hover:bg-surface-container-high transition-colors ${
        alert ? "border-error/30 bg-error-container/5" : "border-outline-variant bg-surface-container-low"
      }`}
    >
      <p className="text-[11px] uppercase text-on-surface-variant">{label}</p>
      <p className="text-xl font-semibold mt-1 text-on-surface">{value}</p>
    </Link>
  );
}

function Widget({ title, href, children }: { title: string; href: string; children: React.ReactNode }) {
  return (
    <div className="border border-outline-variant rounded-lg p-4 bg-surface-container-low">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-medium text-on-surface">{title}</h3>
        <Link href={href} className="text-xs text-primary">View all</Link>
      </div>
      {children}
    </div>
  );
}
