"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@zenbytes/ui";
import { api } from "@/lib/api";
import { useInventory, useInventoryMeta } from "@/hooks/useApi";

export default function ReceiveStockPage() {
  const router = useRouter();
  const { data: inv } = useInventory({ limit: "100" });
  const { data: meta } = useInventoryMeta();
  const [productId, setProductId] = useState("");
  const [warehouseId, setWarehouseId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api("/inventory/receive", {
        method: "POST",
        body: JSON.stringify({ productId, warehouseId, quantity }),
      });
      router.push("/inventory");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg flex flex-col gap-6">
      <PageHeader title="Receive Stock" subtitle="Record incoming inventory against a warehouse." />
      <form onSubmit={submit} className="border border-outline-variant rounded-lg p-4 flex flex-col gap-4 bg-surface-container-low">
        <div>
          <label className="text-xs text-on-surface-variant">Product</label>
          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded border border-outline-variant bg-surface text-sm"
            required
          >
            <option value="">Select product</option>
            {inv?.items.map((p) => (
              <option key={p.id} value={p.id}>{p.sku} — {p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs text-on-surface-variant">Warehouse</label>
          <select
            value={warehouseId}
            onChange={(e) => setWarehouseId(e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded border border-outline-variant bg-surface text-sm"
            required
          >
            <option value="">Select warehouse</option>
            {(meta?.warehouses as { id: string; name: string }[])?.map((w) => (
              <option key={w.id} value={w.id}>{w.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs text-on-surface-variant">Quantity</label>
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-full mt-1 px-3 py-2 rounded border border-outline-variant bg-surface text-sm font-mono-data"
          />
        </div>
        <button type="submit" disabled={loading} className="py-2 rounded bg-primary text-on-primary text-sm font-medium">
          {loading ? "Receiving…" : "Confirm receipt"}
        </button>
      </form>
    </div>
  );
}
