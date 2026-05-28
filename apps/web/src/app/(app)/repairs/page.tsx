"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader, RepairPipeline, StatusBadge } from "@zenbytes/ui";
import { useRepairs } from "@/hooks/useApi";

const TABS = [
  { id: "in-progress", label: "In Progress" },
  { id: "awaiting-parts", label: "Awaiting Parts" },
  { id: "quality-check", label: "Quality Check" },
  { id: "ready", label: "Ready for Pickup" },
];

export default function RepairsPage() {
  const [tab, setTab] = useState("in-progress");
  const { data: repairsData, isLoading } = useRepairs(tab);
  const repairs = (repairsData ?? []) as RepairCard[];

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Repair Pipeline"
        subtitle="Manage service tickets and monitor technician workload."
        actions={
          <>
            <button type="button" className="px-4 py-2 border border-outline-variant rounded text-xs font-medium text-on-surface hover:bg-surface-container flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">filter_list</span> Filter
            </button>
            <Link href="/repairs?new=1" className="px-4 py-2 bg-primary text-on-primary rounded text-xs font-medium flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">add</span> New Ticket
            </Link>
          </>
        }
      />

      <div className="border-b border-outline-variant flex overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-3 border-b-2 text-xs font-medium whitespace-nowrap ${
              tab === t.id ? "border-primary text-primary" : "border-transparent text-on-surface-variant"
            }`}
          >
            {t.label} ({tab === t.id ? repairs.length : "—"})
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-64 rounded-xl bg-surface-container animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {repairs.map((r) => (
            <RepairTicketCard key={r.id} repair={r} />
          ))}
        </div>
      )}
    </div>
  );
}

interface RepairCard {
  id: string;
  ticketNumber: string;
  deviceName: string;
  issueDescription: string;
  status: string;
  priority: string;
  progressPercent: number;
  partsOutOfStock?: boolean;
  technician?: { name: string; initials: string; color: string; activeCount: number };
}

function RepairTicketCard({ repair }: { repair: RepairCard }) {
  const urgent = repair.priority === "URGENT";
  return (
    <Link
      href={`/repairs/${repair.id}`}
      className={`block border rounded-xl p-5 flex flex-col gap-4 hover:border-outline transition-colors bg-surface-container-low ${
        urgent ? "border-error/50" : "border-outline-variant"
      }`}
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
          <span className="font-mono-data text-on-surface-variant">{repair.ticketNumber}</span>
          {urgent ? (
            <StatusBadge variant="error" icon={<span className="material-symbols-outlined text-xs">warning</span>}>Urgent</StatusBadge>
          ) : (
            <StatusBadge variant="neutral">Normal</StatusBadge>
          )}
        </div>
      </div>
      <div>
        <h3 className="text-base font-medium text-on-surface">{repair.deviceName}</h3>
        <p className="text-sm text-on-surface-variant mt-1">{repair.issueDescription}</p>
      </div>
      {repair.partsOutOfStock && (
        <div className="bg-surface-container-high border border-outline-variant rounded p-2 flex items-start gap-2 text-xs text-on-surface-variant">
          <span className="material-symbols-outlined text-base text-tertiary">info</span>
          Display Assembly OOS
        </div>
      )}
      <RepairPipeline currentStatus={repair.status} urgentAtParts={repair.partsOutOfStock} />
      <hr className="border-outline-variant" />
      <div className="flex items-center justify-between">
        {repair.technician ? (
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded flex items-center justify-center text-xs font-medium text-primary"
              style={{ backgroundColor: `${repair.technician.color}33` }}
            >
              {repair.technician.initials}
            </div>
            <div>
              <span className="text-xs font-medium text-on-surface">{repair.technician.name}</span>
              <span className="text-[11px] text-on-surface-variant flex items-center gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${urgent ? "bg-tertiary" : "bg-secondary"}`} />
                {repair.technician.activeCount} Active
              </span>
            </div>
          </div>
        ) : (
          <span className="text-xs text-on-surface-variant">Unassigned</span>
        )}
        <div className="w-24 text-right">
          <div className="flex justify-between text-[11px] text-on-surface-variant mb-1">
            <span>Est.</span>
            <span>{repair.progressPercent}%</span>
          </div>
          <div className="w-full bg-surface-container-highest rounded-full h-1">
            <div
              className={`h-1 rounded-full ${urgent ? "bg-tertiary" : "bg-primary"}`}
              style={{ width: `${repair.progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
