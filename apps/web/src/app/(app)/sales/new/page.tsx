"use client";

import { PageHeader } from "@zenbytes/ui";

export default function NewSalePage() {
  return (
    <div className="max-w-xl">
      <PageHeader title="New Sale" subtitle="POS workflow — connect line items to serial units at checkout." />
      <div className="border border-outline-variant rounded-lg p-8 text-center text-on-surface-variant text-sm">
        Point-of-sale flow: scan SKU → assign serial → payment method → complete sale (decrements inventory).
      </div>
    </div>
  );
}
