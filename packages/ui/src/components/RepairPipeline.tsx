import { REPAIR_STATUSES, REPAIR_STATUS_LABELS } from "@zenbytes/shared";
import { cn } from "../lib/cn";

interface RepairPipelineProps {
  currentStatus: string;
  urgentAtParts?: boolean;
}

export function RepairPipeline({ currentStatus, urgentAtParts }: RepairPipelineProps) {
  const currentIndex = REPAIR_STATUSES.indexOf(currentStatus as (typeof REPAIR_STATUSES)[number]);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1 w-full">
        {REPAIR_STATUSES.slice(0, 6).map((status, i) => {
          const isPast = i < currentIndex;
          const isCurrent = i === currentIndex;
          const isParts = status === "WAITING_PARTS";
          return (
            <div
              key={status}
              className={cn(
                "h-1.5 flex-1 rounded-full relative overflow-hidden",
                isPast && "bg-[var(--primary)]",
                isCurrent && !isParts && "bg-[var(--primary)]",
                isCurrent && isParts && urgentAtParts && "bg-[var(--tertiary)]",
                isCurrent && isParts && !urgentAtParts && "bg-[var(--primary)]",
                !isPast && !isCurrent && "bg-[var(--surface-container-highest)]"
              )}
            >
              {isCurrent && (
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              )}
            </div>
          );
        })}
      </div>
      <div className="flex justify-between text-[10px] font-medium text-[var(--on-surface-variant)] px-0.5">
        {REPAIR_STATUSES.slice(0, 6).map((status, i) => (
          <span
            key={status}
            className={cn(
              i <= currentIndex && status !== "WAITING_PARTS" && "text-[var(--primary)]",
              i === currentIndex && status === "WAITING_PARTS" && urgentAtParts && "text-[var(--tertiary)]",
              i === currentIndex && status === "WAITING_PARTS" && !urgentAtParts && "text-[var(--primary)]"
            )}
          >
            {REPAIR_STATUS_LABELS[status]}
          </span>
        ))}
      </div>
    </div>
  );
}
