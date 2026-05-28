"use client";

import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@zenbytes/ui";
import { api } from "@/lib/api";

export default function TransfersPage() {
  const { data: transfers, isLoading } = useQuery({
    queryKey: ["transfers"],
    queryFn: () => api<Array<{ id: string; quantity: number; status: string; fromWarehouse: { name: string }; toWarehouse: { name: string }; createdAt: string }>>("/inventory/transfers"),
  });

  return (
    <div className="flex flex-col gap-4">
      <PageHeader title="Stock Transfers" subtitle="Inter-warehouse movement and approval queue." />
      <div className="border border-outline-variant rounded-lg overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-on-surface-variant">Loading…</div>
        ) : transfers?.length === 0 ? (
          <div className="p-8 text-center text-on-surface-variant">No transfers yet.</div>
        ) : (
          transfers?.map((t) => (
            <div key={t.id} className="flex items-center justify-between px-4 py-3 border-b border-outline-variant/50 hover:bg-surface-container-high">
              <div>
                <p className="text-sm text-on-surface">{t.fromWarehouse.name} → {t.toWarehouse.name}</p>
                <p className="text-xs text-on-surface-variant font-mono-data">{t.quantity} units · {t.status}</p>
              </div>
              <time className="text-xs text-on-surface-variant">{new Date(t.createdAt).toLocaleDateString()}</time>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
