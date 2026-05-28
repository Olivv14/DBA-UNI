"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PageHeader, FilterBar, StatusBadge } from "@zenbytes/ui";
import { useInventory, useInventoryMeta, type InventoryItem } from "@/hooks/useApi";
import { useUiStore } from "@/lib/stores";

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const [stockStatus, setStockStatus] = useState("");
  const [page, setPage] = useState(1);
  const density = useUiStore((s) => s.density);

  const { data, isLoading } = useInventory({
    page: String(page),
    limit: "20",
    search: search || "",
    stockStatus: stockStatus || "",
  });
  const { data: meta } = useInventoryMeta();

  const chips = [
    { id: "category", label: "Category", active: false },
    { id: "brand", label: "Brand", active: false },
    {
      id: "stock",
      label: stockStatus ? `Stock: ${stockStatus}` : "Stock Status: All",
      active: !!stockStatus,
      onRemove: stockStatus ? () => setStockStatus("") : undefined,
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Inventory Management"
        subtitle="Manage stock levels, pricing, and product lifecycles."
        actions={
          <Link
            href="/inventory/receive"
            className="bg-primary text-on-primary text-xs font-medium px-4 py-2 rounded flex items-center gap-2 hover:opacity-90"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            Receive Stock
          </Link>
        }
      />

      <FilterBar
        searchPlaceholder="Search by SKU, IMEI, or Product Name..."
        searchValue={search}
        onSearchChange={setSearch}
        chips={chips}
        onChipClick={(id) => id === "stock" && setStockStatus(stockStatus ? "" : "low")}
      />

      <div className="flex items-center gap-2 overflow-x-auto">
        <span className="text-[11px] text-on-surface-variant font-medium uppercase tracking-wider mr-2">Bulk Actions</span>
        {["Export", "Move", "Audit"].map((label) => (
          <button
            key={label}
            type="button"
            className="flex items-center gap-1.5 bg-surface-container border border-outline-variant rounded px-3 py-1.5 text-[13px] font-medium text-on-surface hover:bg-surface-container-high whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-sm">
              {label === "Export" ? "download" : label === "Move" ? "local_shipping" : "fact_check"}
            </span>
            {label}
          </button>
        ))}
      </div>

      <div className="border border-outline-variant rounded-lg overflow-hidden flex flex-col">
        <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-surface-container border-b border-outline-variant text-[11px] font-medium text-on-surface-variant uppercase tracking-wider sticky top-0">
          <div className="col-span-8 md:col-span-5">Product</div>
          <div className="col-span-2 hidden md:block">Location</div>
          <div className="col-span-4 md:col-span-3 text-right">Stock Level</div>
          <div className="col-span-2 hidden md:block text-right">Actions</div>
        </div>
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-14 border-b border-outline-variant/50 animate-pulse bg-surface-container-high/30" />
          ))
        ) : (
          data?.items.map((item) => (
            <InventoryRow key={item.id} item={item} density={density} />
          ))
        )}
        <div className="bg-surface-container border-t border-outline-variant px-4 py-2 flex items-center justify-between text-[13px] text-on-surface-variant">
          <span>
            Showing {(page - 1) * 20 + 1}-{Math.min(page * 20, data?.total ?? 0)} of {data?.total ?? 0} items
          </span>
          <div className="flex gap-2">
            <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="disabled:opacity-40">
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button type="button" disabled={page >= (data?.totalPages ?? 1)} onClick={() => setPage((p) => p + 1)}>
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InventoryRow({ item, density }: { item: InventoryItem; density: string }) {
  const py = density === "compact" ? "py-1.5" : "py-2.5";
  const variant = item.stockStatus === "critical" ? "error" : item.stockStatus === "warning" ? "warning" : "success";

  return (
    <div
      className={`grid grid-cols-12 gap-4 px-4 ${py} items-center hover:bg-surface-container-high transition-colors group border-b border-outline-variant/50 ${
        item.stockStatus === "critical" ? "bg-error-container/5" : ""
      }`}
    >
      <div className="col-span-8 md:col-span-5 flex items-center gap-3 min-w-0">
        <div className="relative shrink-0">
          <ProductThumb src={item.imageUrl} name={item.name} />
          {item.stockStatus === "critical" && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full border-2 border-surface" />
          )}
        </div>
        <div className="min-w-0">
          <span className="text-sm font-medium text-on-surface truncate block">{item.name}</span>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="font-mono-data text-on-surface-variant">{item.sku}</span>
            {item.imeiStatus && (
              <span className="text-[12px] text-secondary hidden md:flex items-center gap-0.5">
                <span className="material-symbols-outlined text-xs">check_circle</span>
                IMEI: {item.imeiStatus === "SCANNED" ? "Scanned" : "Pending"}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="col-span-2 hidden md:block">
        <span className="text-[13px] text-on-surface">{item.warehouse ?? "—"}</span>
        {item.bin && <span className="text-[12px] text-on-surface-variant block">Bin: {item.bin}</span>}
      </div>
      <div className="col-span-4 md:col-span-3 flex justify-end">
        <StatusBadge variant={variant} icon={item.stockStatus === "critical" ? <span className="material-symbols-outlined text-xs">warning</span> : undefined}>
          {item.totalStock} Units
        </StatusBadge>
      </div>
      <div className="col-span-2 hidden md:flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Link href={`/inventory/${item.id}`} className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded" title="View">
          <span className="material-symbols-outlined text-lg">visibility</span>
        </Link>
        <button type="button" className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded" title="Adjust">
          <span className="material-symbols-outlined text-lg">edit_square</span>
        </button>
        <button type="button" className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded" title="Move">
          <span className="material-symbols-outlined text-lg">swap_horiz</span>
        </button>
      </div>
    </div>
  );
}

function ProductThumb({ src, name }: { src: string | null; name: string }) {
  const fallback = `/products/placeholder.svg`;
  return (
    <Image
      src={src ?? fallback}
      alt={name}
      width={40}
      height={40}
      className="w-10 h-10 rounded bg-surface-container border border-outline-variant object-cover"
      unoptimized
    />
  );
}
