"use client";

import { memo, useMemo } from "react";
import { CheckCheck, Play } from "lucide-react";
import type {
  SubtopicItem,
  TopicGroup,
  TopicStatus,
} from "@/data/curriculum";
import { PriorityBadge } from "./PriorityBadge";
import { TopicRow } from "./TopicRow";

interface TopicGroupCardProps {
  group: TopicGroup;
  visibleSubtopics: SubtopicItem[];
  statuses: Record<string, TopicStatus>;
  onToggleSubtopic: (
    subtopicId: string,
    nextStatus: TopicStatus,
    origin?: { x: number; y: number },
  ) => void;
  onBatchStatusChange: (
    subtopicIds: string[],
    status: TopicStatus,
    origin?: { x: number; y: number },
  ) => void;
}

export const TopicGroupCard = memo(function TopicGroupCard({
  group,
  visibleSubtopics,
  statuses,
  onToggleSubtopic,
  onBatchStatusChange,
}: TopicGroupCardProps) {
  const isSingleStandalone =
    group.subtopics.length === 1 && group.subtopics[0].title === group.title;

  const { doneCount, totalCount, allVisibleDone } = useMemo(() => {
    let done = 0;
    for (const st of group.subtopics) {
      if (statuses[st.id] === "done") done += 1;
    }
    const visDone =
      visibleSubtopics.length > 0 &&
      visibleSubtopics.every((st) => statuses[st.id] === "done");
    return {
      doneCount: done,
      totalCount: group.subtopics.length,
      allVisibleDone: visDone,
    };
  }, [group.subtopics, visibleSubtopics, statuses]);

  if (isSingleStandalone && visibleSubtopics.length === 1) {
    const subtopic = visibleSubtopics[0];
    return (
      <TopicRow
        subtopic={subtopic}
        status={statuses[subtopic.id] ?? "todo"}
        onToggle={onToggleSubtopic}
      />
    );
  }

  const groupComplete = doneCount === totalCount && totalCount > 0;

  return (
    <div
      className={`rounded-xl border p-3 transition-colors ${
        groupComplete
          ? "border-emerald-500/25 bg-emerald-500/[0.025] dark:border-emerald-500/20 dark:bg-emerald-500/[0.04]"
          : "border-zinc-200/80 bg-zinc-50/60 dark:border-zinc-800/80 dark:bg-zinc-950/40"
      }`}
    >
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-0.5">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span
            className={`text-sm font-semibold ${
              groupComplete
                ? "text-emerald-700 dark:text-emerald-300"
                : "text-zinc-900 dark:text-zinc-100"
            }`}
          >
            {group.title}
          </span>
          <PriorityBadge priority={group.priority} />
          {group.videoUrl ? (
            <a
              href={group.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-rose-500/25 bg-rose-500/10 px-1.5 py-0.5 text-[11px] font-medium text-rose-700 transition-colors hover:bg-rose-500/20 dark:border-rose-500/30 dark:text-rose-300"
            >
              <Play className="h-2.5 w-2.5 fill-current" />
              <span>Video</span>
            </a>
          ) : null}
          {group.hint ? (
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              — {group.hint}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
            {doneCount}/{totalCount}
          </span>
          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              onBatchStatusChange(
                visibleSubtopics.map((st) => st.id),
                allVisibleDone ? "todo" : "done",
                {
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2,
                },
              );
            }}
            className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium text-zinc-500 transition-colors hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 cursor-pointer"
          >
            <CheckCheck className="h-3 w-3" />
            {allVisibleDone ? "Uncheck" : "Done all"}
          </button>
        </div>
      </div>

      <div className="space-y-1.5 border-l-2 border-zinc-200 pl-3 dark:border-zinc-800">
        {visibleSubtopics.map((subtopic) => (
          <TopicRow
            key={subtopic.id}
            subtopic={subtopic}
            status={statuses[subtopic.id] ?? "todo"}
            showPriority={false}
            compact
            onToggle={onToggleSubtopic}
          />
        ))}
      </div>
    </div>
  );
});
