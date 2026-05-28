"use client";

import { use } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@zenbytes/ui";
import { api } from "@/lib/api";

export default function SupplierDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, isLoading } = useQuery({
    queryKey: ["supplier", id],
    queryFn: () => api(`/suppliers/${id}`),
  });

  if (isLoading) return <div className="h-64 animate-pulse bg-surface-container rounded-lg" />;
  const s = data as {
    name: string;
    code: string;
    score: number;
    email?: string;
    performance: { onTimeRate: number; avgLeadDays: number; qualityScore: number };
    purchaseOrders: { poNumber: string; status: string; totalAmount: string }[];
  };

  return (
    <div className="flex flex-col gap-6">
      <Link href="/suppliers" className="text-sm text-primary">← Suppliers</Link>
      <PageHeader title={s?.name ?? ""} subtitle={s?.code} />
      <div className="grid md:grid-cols-3 gap-3">
        {[
          { label: "On-time rate", value: `${s?.performance?.onTimeRate}%` },
          { label: "Avg lead time", value: `${s?.performance?.avgLeadDays} days` },
          { label: "Quality score", value: String(s?.performance?.qualityScore) },
        ].map((m) => (
          <div key={m.label} className="border border-outline-variant rounded-lg p-3">
            <p className="text-[11px] text-on-surface-variant uppercase">{m.label}</p>
            <p className="text-lg font-semibold font-mono-data mt-1">{m.value}</p>
          </div>
        ))}
      </div>
      <section>
        <h3 className="text-sm font-medium mb-2">Recent purchase orders</h3>
        <ul className="border border-outline-variant rounded-lg divide-y divide-outline-variant/50">
          {s?.purchaseOrders?.map((po, i) => (
            <li key={i} className="flex justify-between px-4 py-2 text-sm">
              <span className="font-mono-data">{po.poNumber}</span>
              <span className="text-on-surface-variant">{po.status}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
