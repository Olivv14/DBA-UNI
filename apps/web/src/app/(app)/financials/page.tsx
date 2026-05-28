"use client";

import { PageHeader } from "@zenbytes/ui";
import { useFinancials } from "@/hooks/useApi";

export default function FinancialsPage() {
  const { data, isLoading } = useFinancials();

  if (isLoading) {
    return <div className="grid grid-cols-2 gap-4">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-24 animate-pulse bg-surface-container rounded-lg" />)}</div>;
  }

  const f = data as {
    cashFlow: { inflow: number; outflow: number; net: number };
    revenueForecast: number;
    totalProfit: number;
    operationalCosts: number;
    repairProfitability: number;
    categoryProfitability: { category: string; revenue: number; margin: number }[];
    monthlyComparison: { month: string; revenue: number; profit: number }[];
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Financial Analytics" subtitle="Cash flow, margins, category profitability, and forecasts." />

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card label="Cash inflow" value={`$${f?.cashFlow?.inflow?.toLocaleString()}`} />
        <Card label="Cash outflow" value={`$${f?.cashFlow?.outflow?.toLocaleString()}`} />
        <Card label="Net cash" value={`$${f?.cashFlow?.net?.toLocaleString()}`} highlight />
        <Card label="Revenue forecast" value={`$${f?.revenueForecast?.toLocaleString()}`} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <section className="border border-outline-variant rounded-lg p-4">
          <h3 className="text-sm font-medium mb-4">Monthly comparison</h3>
          <div className="space-y-3">
            {f?.monthlyComparison?.map((m) => (
              <div key={m.month}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{m.month}</span>
                  <span className="font-mono-data">${m.revenue.toLocaleString()}</span>
                </div>
                <div className="h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${Math.min(100, (m.revenue / (f.monthlyComparison[5]?.revenue || 1)) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border border-outline-variant rounded-lg p-4">
          <h3 className="text-sm font-medium mb-4">Category profitability</h3>
          <ul className="space-y-2">
            {f?.categoryProfitability?.map((c) => (
              <li key={c.category} className="flex justify-between text-sm">
                <span>{c.category}</span>
                <span className="font-mono-data text-on-surface-variant">${c.revenue.toLocaleString()} · {c.margin}%</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-outline-variant text-sm">
            <div className="flex justify-between"><span>Repair profitability</span><span className="text-tertiary font-mono-data">${f?.repairProfitability?.toLocaleString()}</span></div>
            <div className="flex justify-between mt-2"><span>Operational costs</span><span className="font-mono-data">${f?.operationalCosts?.toLocaleString()}</span></div>
          </div>
        </section>
      </div>
    </div>
  );
}

function Card({ label, value, highlight }: { label: string; value?: string; highlight?: boolean }) {
  return (
    <div className={`border rounded-lg p-4 ${highlight ? "border-primary/30 bg-primary-container/10" : "border-outline-variant bg-surface-container-low"}`}>
      <p className="text-[11px] uppercase text-on-surface-variant">{label}</p>
      <p className="text-xl font-semibold font-mono-data mt-1">{value ?? "—"}</p>
    </div>
  );
}
