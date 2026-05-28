"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { PageHeader, ActivityTimeline, StatusBadge } from "@zenbytes/ui";
import { useProduct } from "@/hooks/useApi";

export default function ProductDetailPage({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = use(params);
  const { data: product, isLoading } = useProduct(productId);

  if (isLoading) return <div className="animate-pulse h-96 bg-surface-container rounded-lg" />;
  if (!product) return <p>Product not found</p>;

  const p = product as {
    name: string;
    sku: string;
    images: { url: string }[];
    totalStock: number;
    marginPercent: number;
    retailPrice: string;
    costPrice: string;
    warrantyMonths: number;
    supplier?: { name: string; score: number };
    stock: { warehouse: { name: string }; bin?: { code: string }; quantity: number }[];
    serialUnits: { serialNumber?: string; imei?: string; imeiStatus: string }[];
    movements: { type: string; quantity: number; createdAt: string }[];
    salesHistory: { description: string; sale: { createdAt: string; customer?: { name: string } } }[];
    repairHistory: { repair: { ticketNumber: string; deviceName: string } }[];
    analytics: { stockVelocity: string; salesCount: number; returnRate: number };
  };

  const timeline = (p.movements ?? []).slice(0, 8).map((m, i) => ({
    id: String(i),
    title: `${m.type} — ${m.quantity > 0 ? "+" : ""}${m.quantity} units`,
    timestamp: new Date(m.createdAt).toLocaleString(),
  }));

  return (
    <div className="flex flex-col gap-6">
      <Link href="/inventory" className="text-sm text-primary flex items-center gap-1 w-fit">
        <span className="material-symbols-outlined text-sm">arrow_back</span> Inventory
      </Link>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1 border border-outline-variant rounded-lg p-4 bg-surface-container-low">
          <Image
            src={p.images?.[0]?.url ?? "/products/placeholder.svg"}
            alt={p.name}
            width={320}
            height={320}
            className="w-full aspect-square object-contain rounded bg-surface-container mb-4"
            unoptimized
          />
          <h1 className="text-lg font-semibold text-on-surface">{p.name}</h1>
          <p className="font-mono-data text-on-surface-variant mt-1">{p.sku}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <StatusBadge variant="success">{p.totalStock} in stock</StatusBadge>
            <StatusBadge variant="neutral">{p.marginPercent}% margin</StatusBadge>
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col gap-4">
          <PageHeader title="Product intelligence" subtitle="Operational analytics and history" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Stock velocity", value: `${p.analytics?.stockVelocity}/mo` },
              { label: "Sales (90d)", value: String(p.analytics?.salesCount ?? 0) },
              { label: "Return rate", value: `${p.analytics?.returnRate ?? 0}%` },
              { label: "Warranty", value: `${p.warrantyMonths} mo` },
            ].map((m) => (
              <div key={m.label} className="border border-outline-variant rounded-lg p-3 bg-surface-container">
                <p className="text-[11px] uppercase text-on-surface-variant">{m.label}</p>
                <p className="text-lg font-semibold font-mono-data text-on-surface mt-1">{m.value}</p>
              </div>
            ))}
          </div>

          <section className="border border-outline-variant rounded-lg p-4">
            <h3 className="text-sm font-medium text-on-surface mb-3">Warehouse locations</h3>
            <div className="space-y-2">
              {p.stock?.map((s, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span>{s.warehouse.name} {s.bin ? `· ${s.bin.code}` : ""}</span>
                  <span className="font-mono-data">{s.quantity} units</span>
                </div>
              ))}
            </div>
          </section>

          {p.supplier && (
            <section className="border border-outline-variant rounded-lg p-4">
              <h3 className="text-sm font-medium text-on-surface mb-2">Supplier</h3>
              <p className="text-on-surface">{p.supplier.name}</p>
              <p className="text-xs text-on-surface-variant">Score: {p.supplier.score}/100</p>
            </section>
          )}

          <section className="border border-outline-variant rounded-lg p-4">
            <h3 className="text-sm font-medium text-on-surface mb-3">Movement timeline</h3>
            <ActivityTimeline events={timeline} />
          </section>
        </div>
      </div>
    </div>
  );
}
