"use client";

import Link from "next/link";
import { PageHeader, StatusBadge } from "@zenbytes/ui";
import { useSuppliers } from "@/hooks/useApi";

export default function SuppliersPage() {
  const { data: suppliers, isLoading } = useSuppliers();

  return (
    <div className="flex flex-col gap-4">
      <PageHeader title="Suppliers" subtitle="Scoring, purchase orders, shipments, and contract tracking." />
      <div className="border border-outline-variant rounded-lg overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-on-surface-variant">Loading…</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-surface-container border-b border-outline-variant text-[11px] uppercase text-on-surface-variant">
              <tr>
                <th className="text-left py-2.5 px-4">Supplier</th>
                <th className="text-left py-2.5 px-4">Score</th>
                <th className="text-left py-2.5 px-4">Products</th>
                <th className="text-left py-2.5 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50">
              {(suppliers as SupplierRow[])?.map((s) => (
                <tr key={s.id} className="hover:bg-surface-container-high">
                  <td className="py-2.5 px-4">
                    <Link href={`/suppliers/${s.id}`} className="font-medium hover:text-primary">{s.name}</Link>
                    <p className="text-xs text-on-surface-variant font-mono-data">{s.code}</p>
                  </td>
                  <td className="py-2.5 px-4 font-mono-data">{s.score}/100</td>
                  <td className="py-2.5 px-4">{s.productCount}</td>
                  <td className="py-2.5 px-4">
                    {s.hasDelay ? <StatusBadge variant="error">Delayed</StatusBadge> : <StatusBadge variant="success">On track</StatusBadge>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Link href="/suppliers/purchase-orders" className="text-sm text-primary">View purchase orders →</Link>
    </div>
  );
}

interface SupplierRow {
  id: string;
  name: string;
  code: string;
  score: number;
  productCount: number;
  hasDelay: boolean;
}
