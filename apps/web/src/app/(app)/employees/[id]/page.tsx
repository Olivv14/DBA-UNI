"use client";

import { use } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { PageHeader, ActivityTimeline } from "@zenbytes/ui";
import { api } from "@/lib/api";

export default function EmployeeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, isLoading } = useQuery({
    queryKey: ["employee", id],
    queryFn: () => api(`/employees/${id}`),
  });

  if (isLoading) return <div className="h-64 animate-pulse bg-surface-container rounded-lg" />;
  const e = data as {
    user: { name: string; email: string; role: string };
    title?: string;
    stats: { activeRepairs: number; salesTotal: number; utilization: number };
    activity: { action: string; entityType: string; createdAt: string }[];
  };

  const timeline = e?.activity?.map((a, i) => ({
    id: String(i),
    title: `${a.action} ${a.entityType}`,
    timestamp: new Date(a.createdAt).toLocaleString(),
  })) ?? [];

  return (
    <div className="flex flex-col gap-6">
      <Link href="/employees" className="text-sm text-primary">← Employees</Link>
      <PageHeader title={e?.user?.name ?? ""} subtitle={`${e?.title ?? ""} · ${e?.user?.role}`} />
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Active repairs" value={String(e?.stats?.activeRepairs ?? 0)} />
        <Stat label="Sales total" value={`$${e?.stats?.salesTotal?.toLocaleString() ?? 0}`} />
        <Stat label="Utilization" value={`${e?.stats?.utilization ?? 0}%`} />
      </div>
      <section className="border border-outline-variant rounded-lg p-4">
        <h3 className="text-sm font-medium mb-3">Audit trail</h3>
        <ActivityTimeline events={timeline} />
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-outline-variant rounded-lg p-3">
      <p className="text-[11px] uppercase text-on-surface-variant">{label}</p>
      <p className="text-lg font-semibold font-mono-data mt-1">{value}</p>
    </div>
  );
}
