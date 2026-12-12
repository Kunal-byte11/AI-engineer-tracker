"use client";

import { useState } from "react";
import {
  Award,
  Code2,
  Database,
  PlayCircle,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { StreakHeatmap } from "./StreakHeatmap";

interface StatsHeaderProps {
  dsaSolved: number;
  dsaTotal: number;
  sqlSolved: number;
  sqlTotal: number;
  resourcesWatched: number;
  resourcesTotal: number;
  activityByDate: Record<string, number>;
  soundEnabled: boolean;
  unlockedBadgesCount: number;
  totalBadgesCount: number;
  onOpenBadges: () => void;
  onToggleSound: () => void;
  onReset: () => void;
}

export function StatsHeader({
  dsaSolved,
  dsaTotal,
  sqlSolved,
  sqlTotal,
  resourcesWatched,
  resourcesTotal,
  activityByDate,
  soundEnabled,
  unlockedBadgesCount,
  totalBadgesCount,
  onOpenBadges,
  onToggleSound,
  onReset,
}: StatsHeaderProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const totalItems = dsaTotal + sqlTotal + resourcesTotal;
  const totalCompleted = dsaSolved + sqlSolved + resourcesWatched;
  const totalRemaining = totalItems - totalCompleted;
  const overallPercent =
    totalItems > 0 ? Math.round((totalCompleted / totalItems) * 100) : 0;

  const dsaPct = dsaTotal > 0 ? Math.round((dsaSolved / dsaTotal) * 100) : 0;
  const sqlPct = sqlTotal > 0 ? Math.round((sqlSolved / sqlTotal) * 100) : 0;
  const resourcesPct =
    resourcesTotal > 0
      ? Math.round((resourcesWatched / resourcesTotal) * 100)
      : 0;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/60">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3.5">
          <BrandLogo className="mt-0.5 h-10 w-10 shrink-0 shadow-sm rounded-[10px]" />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl dark:text-zinc-50">
                AI Engineer &amp; DSA Tracker
              </h1>
              <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 tabular-nums">
                {totalItems} items
              </span>
            </div>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Master {dsaTotal} DSA problems, LeetCode Top SQL {sqlTotal}, and{" "}
              {resourcesTotal} AI Engineer resources.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenBadges}
            title="View achievement badges"
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-500/15 dark:text-amber-300 cursor-pointer"
          >
            <Award className="h-3.5 w-3.5" />
            <span className="font-mono tabular-nums">
              {unlockedBadgesCount}/{totalBadgesCount} Badges
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            title={
              soundEnabled
                ? "Mute completion sound"
                : "Unmute completion sound"
            }
            aria-pressed={soundEnabled}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              soundEnabled
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-300"
                : "border-zinc-200 bg-white text-zinc-500 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            {soundEnabled ? "Sound On" : "Muted"}
          </button>

          {confirmReset ? (
            <div className="inline-flex items-center gap-1 rounded-xl border border-rose-500/40 bg-rose-500/10 px-2 py-1">
              <span className="px-1 text-xs font-medium text-rose-700 dark:text-rose-300">
                Reset all?
              </span>
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-600 px-2 py-0.5 text-xs font-medium text-white hover:bg-rose-700 cursor-pointer"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg px-2 py-0.5 text-xs font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-rose-300 hover:text-rose-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-rose-500/40 dark:hover:text-rose-400 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Overall progress bar */}
      <div className="mt-5">
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
              Completed:{" "}
              <span className="font-mono text-sm text-emerald-600 dark:text-emerald-400 tabular-nums">
                {overallPercent}%
              </span>
            </span>
            <span className="text-zinc-500 dark:text-zinc-400 tabular-nums">
              {totalCompleted} done · {totalRemaining} todo
            </span>
          </div>
          <span className="font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
            {totalCompleted}/{totalItems}
          </span>
        </div>

        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-zinc-200/80 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${overallPercent}%` }}
            title={`Completed: ${totalCompleted}`}
          />
        </div>
      </div>

      {/* Track breakdown */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/60">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
              <Code2 className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              DSA Sheet
            </span>
            <span className="font-mono font-medium text-zinc-600 dark:text-zinc-400 tabular-nums">
              {dsaSolved}/{dsaTotal} ({dsaPct}%)
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${dsaPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/60">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
              <Database className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
              SQL 50
            </span>
            <span className="font-mono font-medium text-zinc-600 dark:text-zinc-400 tabular-nums">
              {sqlSolved}/{sqlTotal} ({sqlPct}%)
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-cyan-500 transition-all duration-300"
              style={{ width: `${sqlPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/60">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
              <PlayCircle className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
              AI Resources
            </span>
            <span className="font-mono font-medium text-zinc-600 dark:text-zinc-400 tabular-nums">
              {resourcesWatched}/{resourcesTotal} ({resourcesPct}%)
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-rose-500 transition-all duration-300"
              style={{ width: `${resourcesPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* GitHub-style Streak Heatmap */}
      <StreakHeatmap
        activityByDate={activityByDate}
        totalCompletedItems={totalCompleted}
      />
    </div>
  );
}
