"use client";

import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@zenbytes/ui";
import { api } from "@/lib/api";

export default function PurchaseOrdersPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["purchase-orders"],
    queryFn: () => api("/suppliers/purchase-orders"),
  });

  return (
    <div className="flex flex-col gap-4">
      <PageHeader title="Purchase Orders" subtitle="Incoming shipments and approval workflow." />
      <div className="border border-outline-variant rounded-lg overflow-hidden">
        {isLoading ? (
          <p className="p-8 text-center text-on-surface-variant">Loading…</p>
        ) : (
          (data as PO[])?.map((po) => (
            <div key={po.id} className="flex justify-between px-4 py-3 border-b border-outline-variant/50 hover:bg-surface-container-high">
              <div>
                <p className="font-mono-data text-sm">{po.poNumber}</p>
                <p className="text-xs text-on-surface-variant">{po.supplier?.name}</p>
              </div>
              <div className="text-right">
                <p className="text-sm">{po.status}</p>
                <p className="text-xs font-mono-data text-on-surface-variant">${Number(po.totalAmount).toLocaleString()}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

interface PO {
  id: string;
  poNumber: string;
  status: string;
  totalAmount: string;
  supplier?: { name: string };
}
