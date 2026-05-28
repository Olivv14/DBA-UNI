"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@zenbytes/ui";
import { useEmployees } from "@/hooks/useApi";
import { api } from "@/lib/api";

export default function EmployeesPage() {
  const { data: employees, isLoading } = useEmployees();
  const { data: leaderboard } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: () => api("/employees/leaderboard"),
  });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Employees" subtitle="Roles, productivity, shifts, and audit tracking." />
      <section>
        <h3 className="text-sm font-medium mb-3">Sales leaderboard</h3>
        <div className="grid md:grid-cols-3 gap-3 mb-6">
          {(leaderboard as LeaderEntry[])?.map((entry, i) => (
            <div key={i} className="border border-outline-variant rounded-lg p-3 flex items-center gap-3">
              <span className="text-lg font-bold text-primary">#{i + 1}</span>
              <div>
                <p className="text-sm font-medium">{entry.employee?.user?.name}</p>
                <p className="text-xs font-mono-data text-on-surface-variant">${Number(entry.total).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="border border-outline-variant rounded-lg overflow-hidden">
        {isLoading ? (
          <p className="p-8 text-center text-on-surface-variant">Loading…</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-surface-container text-[11px] uppercase text-on-surface-variant border-b border-outline-variant">
              <tr>
                <th className="text-left py-2.5 px-4">Name</th>
                <th className="text-left py-2.5 px-4">Role</th>
                <th className="text-left py-2.5 px-4">Department</th>
                <th className="text-right py-2.5 px-4">Repairs</th>
                <th className="text-right py-2.5 px-4">Sales</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50">
              {(employees as EmpRow[])?.map((e) => (
                <tr key={e.id} className="hover:bg-surface-container-high">
                  <td className="py-2.5 px-4">
                    <Link href={`/employees/${e.id}`} className="flex items-center gap-2 font-medium hover:text-primary">
                      <span
                        className="w-7 h-7 rounded flex items-center justify-center text-[10px] font-bold"
                        style={{ backgroundColor: `${e.avatarColor}33`, color: e.avatarColor }}
                      >
                        {e.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                      {e.name}
                    </Link>
                  </td>
                  <td className="py-2.5 px-4 text-on-surface-variant">{e.role}</td>
                  <td className="py-2.5 px-4">{e.department}</td>
                  <td className="py-2.5 px-4 text-right font-mono-data">{e.repairCount}</td>
                  <td className="py-2.5 px-4 text-right font-mono-data">{e.salesCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

interface EmpRow {
  id: string;
  name: string;
  role: string;
  department?: string;
  avatarColor: string;
  repairCount: number;
  salesCount: number;
}

interface LeaderEntry {
  employee?: { user?: { name: string } };
  total: number;
}
