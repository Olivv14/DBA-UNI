"use client";

import { use } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@zenbytes/ui";
import { api } from "@/lib/api";

export default function SaleDetailPage({ params }: { params: Promise<{ saleId: string }> }) {
  const { saleId } = use(params);
  const { data: sale, isLoading } = useQuery({
    queryKey: ["sale", saleId],
    queryFn: () => api(`/sales/${saleId}`),
  });

  if (isLoading) return <div className="h-64 animate-pulse bg-surface-container rounded-lg" />;
  if (!sale) return <p>Sale not found</p>;

  const s = sale as {
    saleNumber: string;
    status: string;
    subtotal: string;
    taxAmount: string;
    totalAmount: string;
    netProfit: string;
    marginPercent: number;
    customer?: { name: string };
    items: { description: string; quantity: number; unitPrice: string }[];
    payments: { method: string; status: string; amount: string }[];
    invoice?: { number: string };
  };

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <Link href="/sales" className="text-sm text-primary flex items-center gap-1 w-fit">
        <span className="material-symbols-outlined text-sm">arrow_back</span> Sales
      </Link>
      <PageHeader title={`Invoice ${s.invoice?.number ?? s.saleNumber}`} subtitle={s.customer?.name} />
      <div className="border border-outline-variant rounded-lg p-4 bg-surface-container-low">
        <div className="space-y-2 mb-4">
          {s.items?.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span>{item.description} ×{item.quantity}</span>
              <span className="font-mono-data">${Number(item.unitPrice).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <hr className="border-outline-variant my-3" />
        <div className="flex justify-between text-sm"><span>Subtotal</span><span className="font-mono-data">${Number(s.subtotal).toFixed(2)}</span></div>
        <div className="flex justify-between text-sm text-on-surface-variant"><span>Tax</span><span className="font-mono-data">${Number(s.taxAmount).toFixed(2)}</span></div>
        <div className="flex justify-between text-base font-semibold mt-2"><span>Total</span><span className="font-mono-data text-primary">${Number(s.totalAmount).toFixed(2)}</span></div>
        <div className="flex justify-between text-sm mt-2 text-tertiary"><span>Net profit</span><span>${Number(s.netProfit).toFixed(2)} ({s.marginPercent}%)</span></div>
        {s.payments?.[0] && (
          <p className="text-xs text-on-surface-variant mt-4">Payment: {s.payments[0].method} · {s.payments[0].status}</p>
        )}
      </div>
    </div>
  );
}
