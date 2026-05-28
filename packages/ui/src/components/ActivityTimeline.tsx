import { cn } from "../lib/cn";

export interface TimelineEvent {
  id: string;
  title: string;
  description?: string;
  timestamp: string;
  actor?: string;
}

interface ActivityTimelineProps {
  events: TimelineEvent[];
  className?: string;
}

export function ActivityTimeline({ events, className }: ActivityTimelineProps) {
  if (events.length === 0) {
    return <p className="text-sm text-[var(--on-surface-variant)]">No activity yet.</p>;
  }

  return (
    <ol className={cn("space-y-4", className)}>
      {events.map((event, i) => (
        <li key={event.id} className="flex gap-3 relative">
          {i < events.length - 1 && (
            <span className="absolute left-[5px] top-3 bottom-0 w-px bg-[var(--outline-variant)]" />
          )}
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--primary)] shrink-0 mt-1.5 z-10" />
          <div className="flex-1 min-w-0 pb-2">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-medium text-[var(--on-surface)]">{event.title}</p>
              <time className="text-[11px] text-[var(--on-surface-variant)] shrink-0 font-mono-data">
                {event.timestamp}
              </time>
            </div>
            {event.description && (
              <p className="text-xs text-[var(--on-surface-variant)] mt-0.5">{event.description}</p>
            )}
            {event.actor && (
              <p className="text-[11px] text-[var(--on-surface-variant)] mt-1">by {event.actor}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
