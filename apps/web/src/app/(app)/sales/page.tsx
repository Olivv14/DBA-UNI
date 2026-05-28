"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@zenbytes/ui";
import { useSales, useSalesMetrics } from "@/hooks/useApi";

function Sparkline({ className }: { className?: string }) {
  return (
    <svg className={`w-12 h-6 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 50 20">
      <path d="M0 20 L10 15 L20 18 L30 10 L40 12 L50 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SalesPage() {
  const [page, setPage] = useState(1);
  const { data: metrics } = useSalesMetrics();
  const { data: sales, isLoading } = useSales({ page: String(page), limit: "20" });

  const m = metrics as {
    totalSales?: number;
    ebit?: number;
    operatingMargin?: number;
    operationalCosts?: number;
    taxLiability?: number;
    vsYesterday?: number;
    costsVsLastMonth?: number;
  } | undefined;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Sales & Financials"
        subtitle="Overview of transaction logs and profitability tracking."
        actions={
          <button type="button" className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-low text-xs font-medium flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">calendar_today</span> Oct 1 - Oct 31
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Sales", value: `$${(m?.totalSales ?? 34290.5).toLocaleString()}`, sub: `↑ ${m?.vsYesterday ?? 14.2}% vs yesterday`, spark: "text-tertiary" },
          { label: "EBIT (MTD)", value: `$${(m?.ebit ?? 142800).toLocaleString()}`, sub: `${m?.operatingMargin ?? 28}% Operating Margin`, spark: "text-primary" },
          { label: "Operational Costs", value: `$${(m?.operationalCosts ?? 84120).toLocaleString()}`, sub: `↓ ${Math.abs(m?.costsVsLastMonth ?? 2.1)}% vs last month`, spark: "text-error", negative: true },
          { label: "Est. Tax Liability", value: `$${(m?.taxLiability ?? 32450).toLocaleString()}`, sub: "Accrued Q3", spark: "text-on-surface-variant" },
        ].map((card) => (
          <div key={card.label} className="bg-surface-container border border-outline-variant rounded-xl p-5">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-[11px] uppercase tracking-wider text-on-surface-variant">{card.label}</h3>
              <Sparkline className={card.spark} />
            </div>
            <div className="text-2xl font-semibold text-on-surface">{card.value}</div>
            <p className={`text-xs mt-1 ${card.negative ? "text-error" : "text-on-surface-variant"}`}>{card.sub}</p>
          </div>
        ))}
      </div>

      <div className="border border-outline-variant rounded-xl overflow-hidden bg-surface-container-lowest">
        <div className="p-4 border-b border-outline-variant flex justify-between items-center flex-wrap gap-4 bg-surface-container-low">
          <h3 className="text-base font-medium flex items-center gap-2">
            <span className="material-symbols-outlined text-on-surface-variant">list_alt</span>
            Transaction Logs
          </h3>
          <div className="flex gap-2 flex-wrap">
            {["Salesperson", "Status"].map((f) => (
              <button key={f} type="button" className="px-3 py-1.5 rounded border border-outline-variant bg-surface text-xs text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">{f === "Salesperson" ? "person" : "payments"}</span> {f}
              </button>
            ))}
            <button type="button" className="px-3 py-1.5 bg-primary-container text-on-primary-container text-xs rounded border border-outline-variant flex items-center gap-2">
              <span className="material-symbols-outlined text-base">download</span> Export
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="border-b border-outline-variant text-on-surface-variant text-[11px] uppercase bg-surface-container-low/50">
                <th className="py-2.5 px-4 font-medium">Date/Time</th>
                <th className="py-2.5 px-4 font-medium">Customer</th>
                <th className="py-2.5 px-4 font-medium">Device(s) Sold</th>
                <th className="py-2.5 px-4 font-medium">Payment</th>
                <th className="py-2.5 px-4 font-medium text-right">Net Profit</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-outline-variant/40">
              {isLoading ? (
                <tr><td colSpan={5} className="py-8 text-center text-on-surface-variant">Loading…</td></tr>
              ) : (
                (sales as { items: SaleRow[] })?.items?.map((row) => (
                  <tr key={row.id} className="hover:bg-surface-container transition-colors">
                    <td className="py-2.5 px-4 text-on-surface-variant font-mono-data text-xs">
                      {new Date(row.createdAt).toLocaleString()}
                    </td>
                    <td className="py-2.5 px-4">
                      <Link href={`/sales/${row.id}`} className="font-medium hover:text-primary">
                        {row.customer?.name ?? "—"}
                      </Link>
                    </td>
                    <td className="py-2.5 px-4 text-on-surface-variant truncate max-w-[200px]">{row.devices}</td>
                    <td className="py-2.5 px-4">
                      <span className="inline-flex px-1.5 py-0.5 rounded text-[10px] border border-outline-variant bg-surface-bright text-on-surface-variant">
                        {row.paymentMethod?.replace("_", " ") ?? "—"}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <div className="font-medium text-primary">${row.netProfit.toFixed(2)}</div>
                      <div className="text-tertiary text-[11px] font-medium">{row.marginPercent}% margin</div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

interface SaleRow {
  id: string;
  createdAt: string;
  customer?: { name: string };
  devices: string;
  paymentMethod?: string;
  netProfit: number;
  marginPercent: number;
}
