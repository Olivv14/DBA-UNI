"use client";

import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table";
import { useState } from "react";
import { cn } from "../lib/cn";

export type { ColumnDef };

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T, unknown>[];
  density?: "compact" | "comfortable";
  enableSelection?: boolean;
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: (state: RowSelectionState) => void;
  onRowClick?: (row: T) => void;
  expandedRow?: (row: T) => React.ReactNode;
  getRowClassName?: (row: T) => string;
  isLoading?: boolean;
  emptyMessage?: string;
}

export function DataTable<T>({
  data,
  columns,
  density = "comfortable",
  enableSelection,
  rowSelection: controlledSelection,
  onRowSelectionChange,
  onRowClick,
  expandedRow,
  getRowClassName,
  isLoading,
  emptyMessage = "No results",
}: DataTableProps<T>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [internalSelection, setInternalSelection] = useState<RowSelectionState>({});
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const rowSelection = controlledSelection ?? internalSelection;

  const table = useReactTable({
    data,
    columns,
    state: { sorting, rowSelection },
    onSortingChange: setSorting,
    onRowSelectionChange: (updater) => {
      const next = typeof updater === "function" ? updater(rowSelection) : updater;
      if (onRowSelectionChange) onRowSelectionChange(next);
      else setInternalSelection(next);
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    enableRowSelection: enableSelection,
    getRowId: (row, i) => (row as { id?: string }).id ?? String(i),
  });

  const rowHeight = density === "compact" ? "py-1.5" : "py-2.5";

  if (isLoading) {
    return (
      <div className="border border-[var(--outline-variant)] rounded-lg overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className={cn("px-4 border-b border-[var(--outline-variant)]/50 animate-pulse", rowHeight)}>
            <div className="h-4 bg-[var(--surface-container-high)] rounded w-full" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="border border-[var(--outline-variant)] rounded-lg overflow-hidden flex flex-col">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 z-10 bg-[var(--surface-container)] border-b border-[var(--outline-variant)]">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => (
                  <th
                    key={header.id}
                    className={cn(
                      "px-4 text-[11px] font-medium uppercase tracking-wider text-[var(--on-surface-variant)]",
                      rowHeight,
                      header.column.getCanSort() && "cursor-pointer select-none hover:text-[var(--on-surface)]"
                    )}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="text-sm text-[var(--on-surface)] divide-y divide-[var(--outline-variant)]/50">
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-[var(--on-surface-variant)]">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => {
                const rowId = row.id;
                const isExpanded = expandedId === rowId;
                return (
                  <>
                    <tr
                      key={rowId}
                      className={cn(
                        "hover:bg-[var(--surface-container-high)] transition-colors group",
                        onRowClick && "cursor-pointer",
                        getRowClassName?.(row.original)
                      )}
                      onClick={() => onRowClick?.(row.original)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && expandedRow) {
                          setExpandedId(isExpanded ? null : rowId);
                        }
                      }}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} className={cn("px-4", rowHeight)}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                    {isExpanded && expandedRow && (
                      <tr key={`${rowId}-exp`}>
                        <td colSpan={columns.length} className="px-4 py-3 bg-[var(--surface-container-low)]">
                          {expandedRow(row.original)}
                        </td>
                      </tr>
                    )}
                  </>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
