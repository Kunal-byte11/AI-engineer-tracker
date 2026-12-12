"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Calendar, Flame, Trophy } from "lucide-react";
import {
  addDaysToDateKey,
  computeStreakStats,
  getLocalDateKey,
} from "@/lib/storage";

interface StreakHeatmapProps {
  activityByDate: Record<string, number>;
  totalCompletedItems?: number;
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const WEEKDAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function subscribeNoop() {
  return () => {};
}

function getClientTodayKey(): string {
  return getLocalDateKey();
}

function getServerTodayKey(): string | null {
  return null;
}

function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatReadableDate(dateKey: string): string {
  const dt = parseDateKey(dateKey);
  return `${MONTH_NAMES[dt.getMonth()]} ${dt.getDate()}, ${dt.getFullYear()}`;
}

function getIntensityClass(count: number): string {
  if (count <= 0) {
    return "bg-zinc-200/75 dark:bg-zinc-800/85";
  }
  if (count === 1) {
    return "bg-emerald-400 dark:bg-emerald-700";
  }
  if (count <= 3) {
    return "bg-emerald-500 dark:bg-emerald-500";
  }
  if (count <= 5) {
    return "bg-emerald-600 dark:bg-emerald-400";
  }
  return "bg-emerald-700 dark:bg-emerald-300";
}

interface DayCell {
  dateKey: string;
  count: number;
}

export function StreakHeatmap({
  activityByDate,
  totalCompletedItems = 0,
}: StreakHeatmapProps) {
  const todayKey = useSyncExternalStore(
    subscribeNoop,
    getClientTodayKey,
    getServerTodayKey,
  );
  const [hoveredCell, setHoveredCell] = useState<{
    dateKey: string;
    count: number;
  } | null>(null);

  const effectiveActivity = useMemo(() => {
    if (!todayKey) return activityByDate;
    const hasRecorded = Object.values(activityByDate).some((v) => v > 0);
    if (!hasRecorded && totalCompletedItems > 0) {
      return { [todayKey]: totalCompletedItems };
    }
    return activityByDate;
  }, [activityByDate, todayKey, totalCompletedItems]);

  const streakStats = useMemo(
    () =>
      todayKey
        ? computeStreakStats(effectiveActivity, todayKey)
        : {
            currentStreak: 0,
            longestStreak: 0,
            activeDays: 0,
            totalCompletions: 0,
          },
    [effectiveActivity, todayKey],
  );

  const { startKey, rowLabels, weeks, monthLabels } = useMemo(() => {
    if (!todayKey) {
      return {
        startKey: null as string | null,
        rowLabels: [] as string[],
        weeks: [] as DayCell[][],
        monthLabels: [] as { col: number; label: string }[],
      };
    }

    const activeKeys = Object.keys(effectiveActivity)
      .filter((k) => (effectiveActivity[k] ?? 0) > 0)
      .sort();
    const earliestActive = activeKeys[0];
    const gridStartKey =
      earliestActive && earliestActive < todayKey ? earliestActive : todayKey;

    const startDow = parseDateKey(gridStartKey).getDay();
    const labelsForRows = Array.from({ length: 7 }, (_, row) =>
      row === 0 || row === 2 || row === 4
        ? WEEKDAY_SHORT[(startDow + row) % 7]
        : "",
    );

    const totalWeeks = 52;
    const weekCols: DayCell[][] = [];
    const mLabels: { col: number; label: string }[] = [];
    let lastLabeledMonth = -1;

    for (let w = 0; w < totalWeeks; w += 1) {
      const colDays: DayCell[] = [];
      let monthInCol: number | null = null;

      for (let d = 0; d < 7; d += 1) {
        const key = addDaysToDateKey(gridStartKey, w * 7 + d);
        const dt = parseDateKey(key);
        const count = effectiveActivity[key] ?? 0;
        colDays.push({ dateKey: key, count });

        if (dt.getDate() === 1) {
          monthInCol = dt.getMonth();
        } else if (w === 0 && d === 0 && monthInCol === null) {
          monthInCol = dt.getMonth();
        }
      }

      if (monthInCol !== null && monthInCol !== lastLabeledMonth) {
        const prevCol = mLabels[mLabels.length - 1]?.col ?? -99;
        if (w - prevCol >= 3) {
          mLabels.push({
            col: w,
            label: MONTH_NAMES[monthInCol],
          });
          lastLabeledMonth = monthInCol;
        }
      }

      weekCols.push(colDays);
    }

    return {
      startKey: gridStartKey,
      rowLabels: labelsForRows,
      weeks: weekCols,
      monthLabels: mLabels,
    };
  }, [effectiveActivity, todayKey]);

  return (
    <div className="mt-4 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60">
      {/* Streak Metrics Row */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-0.5 font-medium ${
              streakStats.currentStreak > 0
                ? "border-emerald-500/35 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                : "border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            <Flame
              className={`h-3.5 w-3.5 ${
                streakStats.currentStreak > 0
                  ? "fill-emerald-500 text-emerald-500"
                  : "text-zinc-400"
              }`}
            />
            <span>
              Streak:{" "}
              <strong className="font-mono tabular-nums">
                {streakStats.currentStreak}
              </strong>{" "}
              {streakStats.currentStreak === 1 ? "day" : "days"}
            </span>
          </span>

          <span className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
            <Trophy className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>
              Best:{" "}
              <strong className="font-mono text-zinc-800 dark:text-zinc-200 tabular-nums">
                {streakStats.longestStreak}
              </strong>{" "}
              {streakStats.longestStreak === 1 ? "day" : "days"}
            </span>
          </span>

          <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
            <Calendar className="h-3.5 w-3.5" />
            <span className="font-mono tabular-nums">
              {streakStats.totalCompletions} completions ·{" "}
              {streakStats.activeDays} active{" "}
              {streakStats.activeDays === 1 ? "day" : "days"}
            </span>
          </span>
        </div>
      </div>

      {/* GitHub-style Contribution Grid (starting from Today forward) */}
      {!todayKey || !startKey ? (
        <div className="h-[116px] w-full animate-pulse rounded-lg bg-zinc-200/60 dark:bg-zinc-800/50" />
      ) : (
        <>
          <div className="overflow-x-auto pb-1">
            <div className="inline-block min-w-max">
              {/* Month Labels */}
              <div className="relative mb-1.5 ml-7 h-3.5 text-[10px] text-zinc-500 dark:text-zinc-400">
                {monthLabels.map((m) => (
                  <span
                    key={`${m.col}-${m.label}`}
                    style={{ left: `${m.col * 14}px` }}
                    className="absolute top-0 whitespace-nowrap"
                  >
                    {m.label}
                  </span>
                ))}
              </div>

              <div className="flex items-start gap-1.5">
                {/* Day-of-week labels */}
                <div className="grid grid-rows-7 gap-[3px] pr-1 text-[10px] leading-[11px] text-zinc-400 dark:text-zinc-500">
                  {rowLabels.map((lbl, idx) => (
                    <span key={idx} className="h-[11px]">
                      {lbl}
                    </span>
                  ))}
                </div>

                {/* 52 Week Columns starting from today */}
                <div className="flex gap-[3px]">
                  {weeks.map((week, wIdx) => (
                    <div
                      key={week[0]?.dateKey ?? wIdx}
                      className="grid grid-rows-7 gap-[3px]"
                    >
                      {week.map((cell) => {
                        const isToday = cell.dateKey === todayKey;
                        const label = `${cell.count} ${
                          cell.count === 1 ? "completion" : "completions"
                        } on ${formatReadableDate(cell.dateKey)}${
                          isToday ? " (Today)" : ""
                        }`;
                        return (
                          <button
                            key={cell.dateKey}
                            type="button"
                            title={label}
                            aria-label={label}
                            onMouseEnter={() =>
                              setHoveredCell({
                                dateKey: cell.dateKey,
                                count: cell.count,
                              })
                            }
                            onFocus={() =>
                              setHoveredCell({
                                dateKey: cell.dateKey,
                                count: cell.count,
                              })
                            }
                            onMouseLeave={() => setHoveredCell(null)}
                            onBlur={() => setHoveredCell(null)}
                            className={`h-[11px] w-[11px] rounded-[2px] transition-transform hover:scale-125 ${getIntensityClass(
                              cell.count,
                            )} ${
                              isToday
                                ? cell.count > 0
                                  ? "ring-2 ring-emerald-500/75 ring-offset-1 ring-offset-zinc-50 dark:ring-emerald-400/80 dark:ring-offset-zinc-950"
                                  : "ring-1 ring-zinc-900/45 ring-offset-1 ring-offset-zinc-50 dark:ring-white/60 dark:ring-offset-zinc-950"
                                : ""
                            }`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer readout + Legend */}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
            <span>
              {hoveredCell
                ? `${hoveredCell.count} ${
                    hoveredCell.count === 1 ? "completion" : "completions"
                  } on ${formatReadableDate(hoveredCell.dateKey)}${
                    hoveredCell.dateKey === todayKey ? " (Today)" : ""
                  }`
                : `Started ${formatReadableDate(startKey)} · Complete an item each day to keep your green streak`}
            </span>

            <div className="flex items-center gap-1">
              <span>Less</span>
              <span className="h-[10px] w-[10px] rounded-[2px] bg-zinc-200/75 dark:bg-zinc-800/85" />
              <span className="h-[10px] w-[10px] rounded-[2px] bg-emerald-400 dark:bg-emerald-700" />
              <span className="h-[10px] w-[10px] rounded-[2px] bg-emerald-500" />
              <span className="h-[10px] w-[10px] rounded-[2px] bg-emerald-600 dark:bg-emerald-400" />
              <span className="h-[10px] w-[10px] rounded-[2px] bg-emerald-700 dark:bg-emerald-300" />
              <span>More</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
