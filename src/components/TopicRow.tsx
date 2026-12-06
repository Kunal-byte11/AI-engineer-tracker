"use client";

import { memo, useState } from "react";
import { Check } from "lucide-react";
import type { SubtopicItem, TopicStatus } from "@/data/curriculum";
import { PriorityBadge } from "./PriorityBadge";

interface TopicRowProps {
  subtopic: SubtopicItem;
  status: TopicStatus;
  showPriority?: boolean;
  compact?: boolean;
  onToggle: (
    subtopicId: string,
    nextStatus: TopicStatus,
    origin?: { x: number; y: number },
  ) => void;
}

export const TopicRow = memo(function TopicRow({
  subtopic,
  status,
  showPriority = true,
  compact = false,
  onToggle,
}: TopicRowProps) {
  const [justCompleted, setJustCompleted] = useState(false);

  const isDone = status === "done";

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextStatus: TopicStatus = isDone ? "todo" : "done";
    const rect = e.currentTarget.getBoundingClientRect();
    const origin = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };

    if (nextStatus === "done") {
      setJustCompleted(true);
      window.setTimeout(() => setJustCompleted(false), 600);
    } else {
      setJustCompleted(false);
    }

    onToggle(subtopic.id, nextStatus, origin);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`Mark "${subtopic.title}" as ${isDone ? "todo" : "done"}`}
      aria-pressed={isDone}
      className={`group flex w-full items-center justify-between gap-3 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
        compact ? "px-3 py-2" : "px-3.5 py-2.5"
      } ${
        isDone
          ? "border-emerald-500/25 bg-emerald-500/[0.04] dark:border-emerald-500/20 dark:bg-emerald-500/[0.06]"
          : "border-zinc-200/80 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700"
      } ${justCompleted ? "animate-row-flash" : ""}`}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <span
          className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border transition-colors ${
            isDone
              ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500"
              : "border-zinc-300 bg-white group-hover:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-950 dark:group-hover:border-zinc-500"
          } ${justCompleted ? "animate-check-pop" : ""}`}
        >
          {isDone ? <Check className="h-3 w-3 stroke-[2.75]" /> : null}
        </span>

        <span
          className={`text-sm leading-snug transition-colors ${
            compact ? "font-normal" : "font-medium"
          } ${
            isDone
              ? "text-zinc-500 line-through decoration-zinc-400/70 dark:text-zinc-400"
              : "text-zinc-800 dark:text-zinc-100"
          }`}
        >
          {subtopic.title}
        </span>
      </div>

      {showPriority ? <PriorityBadge priority={subtopic.priority} /> : null}
    </button>
  );
});
