import { PRIORITY_META, type Priority } from "@/data/curriculum";

const PRIORITY_STYLES: Record<Priority, string> = {
  must: "bg-rose-500/10 text-rose-700 border-rose-500/25 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30",
  often:
    "bg-amber-500/10 text-amber-800 border-amber-500/25 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30",
  bonus:
    "bg-emerald-500/10 text-emerald-700 border-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30",
};

const PRIORITY_DOTS: Record<Priority, string> = {
  must: "bg-rose-500",
  often: "bg-amber-500",
  bonus: "bg-emerald-500",
};

interface PriorityBadgeProps {
  priority: Priority;
  compact?: boolean;
}

export function PriorityBadge({ priority, compact = false }: PriorityBadgeProps) {
  const meta = PRIORITY_META[priority];
  return (
    <span
      title={meta.description}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium leading-4 whitespace-nowrap ${PRIORITY_STYLES[priority]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${PRIORITY_DOTS[priority]}`}
        aria-hidden="true"
      />
      <span>{compact ? meta.shortLabel : meta.label}</span>
    </span>
  );
}
