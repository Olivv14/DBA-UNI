"use client";

import { use } from "react";
import Link from "next/link";
import { PageHeader, RepairPipeline, ActivityTimeline } from "@zenbytes/ui";
import { useRepair, useUpdateRepairStatus } from "@/hooks/useApi";
import { REPAIR_STATUSES } from "@zenbytes/shared";

export default function RepairDetailPage({ params }: { params: Promise<{ ticketId: string }> }) {
  const { ticketId } = use(params);
  const { data: repair, isLoading } = useRepair(ticketId);
  const updateStatus = useUpdateRepairStatus();

  if (isLoading) return <div className="h-96 animate-pulse bg-surface-container rounded-lg" />;
  if (!repair) return <p>Ticket not found</p>;

  const r = repair as {
    ticketNumber: string;
    deviceName: string;
    issueDescription: string;
    status: string;
    priority: string;
    progressPercent: number;
    parts: { product: { name: string }; isOutOfStock: boolean }[];
    notes: { author: string; content: string; createdAt: string; isCustomerFacing: boolean }[];
    statusHistory: { status: string; createdAt: string }[];
    technician?: { user: { name: string } };
    customer?: { name: string };
  };

  const timeline = r.statusHistory?.map((h, i) => ({
    id: String(i),
    title: `Status: ${h.status}`,
    timestamp: new Date(h.createdAt).toLocaleString(),
  })) ?? [];

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <Link href="/repairs" className="text-sm text-primary flex items-center gap-1 w-fit">
        <span className="material-symbols-outlined text-sm">arrow_back</span> Repairs
      </Link>
      <PageHeader title={r.deviceName} subtitle={`${r.ticketNumber} · ${r.issueDescription}`} />
      <RepairPipeline currentStatus={r.status} urgentAtParts={r.parts?.some((p) => p.isOutOfStock)} />
      <div className="flex flex-wrap gap-2">
        {REPAIR_STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            disabled={updateStatus.isPending}
            onClick={() => updateStatus.mutate({ id: ticketId, status: s })}
            className={`px-3 py-1 text-xs rounded border ${
              r.status === s ? "border-primary bg-primary-container/20 text-primary" : "border-outline-variant text-on-surface-variant"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <section className="border border-outline-variant rounded-lg p-4">
          <h3 className="text-sm font-medium mb-3">Notes</h3>
          {r.notes?.map((n, i) => (
            <div key={i} className="mb-3 pb-3 border-b border-outline-variant/50 last:border-0">
              <p className="text-sm text-on-surface">{n.content}</p>
              <p className="text-[11px] text-on-surface-variant mt-1">{n.author} · {new Date(n.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </section>
        <section className="border border-outline-variant rounded-lg p-4">
          <h3 className="text-sm font-medium mb-3">Timeline</h3>
          <ActivityTimeline events={timeline} />
        </section>
      </div>
    </div>
  );
}
