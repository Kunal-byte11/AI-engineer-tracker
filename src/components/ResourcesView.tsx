"use client";

import { memo, useMemo, useState } from "react";
import { Check, Lock, Play, PlayCircle } from "lucide-react";
import {
  RESOURCE_CATEGORIES,
  VIDEO_RESOURCES,
  type ResourceCategory,
  type VideoResource,
} from "@/data/resources";

export type ResourceCategoryFilter = "all" | ResourceCategory;
export type ResourceWatchFilter = "all" | "unwatched" | "watched";

interface ResourcesViewProps {
  watchedResources: Record<string, boolean>;
  searchQuery: string;
  categoryFilter: ResourceCategoryFilter;
  watchFilter: ResourceWatchFilter;
  onToggleWatched: (
    resourceId: string,
    nextWatched: boolean,
    origin?: { x: number; y: number },
  ) => void;
  onWatchVideo: (resource: VideoResource) => void;
  onClearFilters: () => void;
}

const PREV_RESOURCE_BY_ID = new Map<string, VideoResource | null>(
  VIDEO_RESOURCES.map((res, idx) => [
    res.id,
    idx > 0 ? VIDEO_RESOURCES[idx - 1] : null,
  ]),
);

interface ResourceRowProps {
  resource: VideoResource;
  isWatched: boolean;
  isUnlocked: boolean;
  prevTitle: string | null;
  onToggleWatched: ResourcesViewProps["onToggleWatched"];
  onWatchVideo: ResourcesViewProps["onWatchVideo"];
}

const ResourceRow = memo(function ResourceRow({
  resource,
  isWatched,
  isUnlocked,
  prevTitle,
  onToggleWatched,
  onWatchVideo,
}: ResourceRowProps) {
  const [justCompleted, setJustCompleted] = useState(false);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isUnlocked) return;
    const nextWatched = !isWatched;
    const rect = e.currentTarget.getBoundingClientRect();
    const origin = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };

    if (nextWatched) {
      setJustCompleted(true);
      window.setTimeout(() => setJustCompleted(false), 600);
    } else {
      setJustCompleted(false);
    }

    onToggleWatched(resource.id, nextWatched, origin);
  };

  const lockedHint = prevTitle
    ? `Complete "${prevTitle}" first to unlock`
    : "Complete the previous video first to unlock";

  return (
    <div
      className={`group flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-all duration-200 ${
        !isUnlocked
          ? "border-zinc-200/60 bg-zinc-50/70 opacity-70 dark:border-zinc-800/60 dark:bg-zinc-900/30"
          : isWatched
            ? "border-emerald-500/25 bg-emerald-500/[0.04] dark:border-emerald-500/20 dark:bg-emerald-500/[0.06]"
            : "border-zinc-200/80 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700"
      } ${justCompleted ? "animate-row-flash" : ""}`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          type="button"
          onClick={handleToggle}
          disabled={!isUnlocked}
          title={!isUnlocked ? lockedHint : undefined}
          aria-label={
            !isUnlocked
              ? `${resource.title} locked — ${lockedHint}`
              : `Mark "${resource.title}" as ${isWatched ? "unwatched" : "watched"}`
          }
          aria-pressed={isWatched}
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
            !isUnlocked
              ? "border-zinc-200 bg-zinc-100 text-zinc-400 cursor-not-allowed dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-500"
              : isWatched
                ? "border-emerald-600 bg-emerald-600 text-white cursor-pointer dark:border-emerald-500 dark:bg-emerald-500"
                : "border-zinc-300 bg-white hover:border-zinc-400 cursor-pointer dark:border-zinc-600 dark:bg-zinc-950 dark:hover:border-zinc-500"
          } ${justCompleted ? "animate-check-pop" : ""}`}
        >
          {!isUnlocked ? (
            <Lock className="h-3 w-3" />
          ) : isWatched ? (
            <Check className="h-3 w-3 stroke-[2.75]" />
          ) : null}
        </button>

        <span className="font-mono text-[11px] font-semibold text-zinc-400 dark:text-zinc-500 tabular-nums">
          {String(resource.order).padStart(2, "0")}
        </span>

        {isUnlocked ? (
          <button
            type="button"
            onClick={() => onWatchVideo(resource)}
            className={`truncate text-left text-sm font-medium transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer ${
              isWatched
                ? "text-zinc-500 line-through decoration-zinc-400/70 dark:text-zinc-400"
                : "text-zinc-800 dark:text-zinc-100"
            }`}
          >
            {resource.title}
          </button>
        ) : (
          <div className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {resource.title}
            </span>
            <span className="block truncate text-[11px] text-zinc-400 dark:text-zinc-500">
              {lockedHint}
            </span>
          </div>
        )}
      </div>

      {isUnlocked ? (
        <button
          type="button"
          onClick={() => onWatchVideo(resource)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-rose-500/25 bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-500/20 dark:border-rose-500/30 dark:text-rose-300 cursor-pointer"
        >
          <Play className="h-3 w-3 fill-current" />
          <span>Watch</span>
        </button>
      ) : (
        <span
          title={lockedHint}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-500"
        >
          <Lock className="h-3 w-3" />
          <span>Locked</span>
        </span>
      )}
    </div>
  );
});

export function ResourcesView({
  watchedResources,
  searchQuery,
  categoryFilter,
  watchFilter,
  onToggleWatched,
  onWatchVideo,
  onClearFilters,
}: ResourcesViewProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const watchedCount = useMemo(
    () => VIDEO_RESOURCES.filter((r) => Boolean(watchedResources[r.id])).length,
    [watchedResources],
  );
  const totalCount = VIDEO_RESOURCES.length;
  const watchedPercent =
    totalCount > 0 ? Math.round((watchedCount / totalCount) * 100) : 0;

  const groupedCategories = useMemo(() => {
    return RESOURCE_CATEGORIES.filter(
      (cat) => categoryFilter === "all" || cat.id === categoryFilter,
    )
      .map((cat) => {
        const items = VIDEO_RESOURCES.filter((res) => {
          if (res.category !== cat.id) return false;
          const isWatched = Boolean(watchedResources[res.id]);
          if (watchFilter === "watched" && !isWatched) return false;
          if (watchFilter === "unwatched" && isWatched) return false;
          if (normalizedQuery) {
            const haystack = `${res.title} ${cat.label}`.toLowerCase();
            if (!haystack.includes(normalizedQuery)) return false;
          }
          return true;
        });

        const catTotal = VIDEO_RESOURCES.filter(
          (r) => r.category === cat.id,
        ).length;
        const catWatched = VIDEO_RESOURCES.filter(
          (r) => r.category === cat.id && Boolean(watchedResources[r.id]),
        ).length;

        return {
          category: cat,
          items,
          catTotal,
          catWatched,
        };
      })
      .filter((group) => group.items.length > 0);
  }, [categoryFilter, watchFilter, normalizedQuery, watchedResources]);

  const hasActiveFilters =
    categoryFilter !== "all" ||
    watchFilter !== "all" ||
    normalizedQuery.length > 0;

  return (
    <div className="space-y-4">
      {/* Banner */}
      <div className="flex flex-col gap-3 rounded-2xl border border-rose-500/25 bg-rose-500/[0.06] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-rose-500/30 dark:bg-rose-500/10">
        <div className="flex items-start gap-3">
          <PlayCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Curated Video Resources ({totalCount} playlists &amp; lectures)
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Sequential unlock: complete each video in order to unlock the next
              one.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 pl-8 sm:pl-0 shrink-0">
          <div className="w-28">
            <div className="mb-1 flex items-center justify-between text-[11px] font-mono text-zinc-600 dark:text-zinc-300 tabular-nums">
              <span>
                {watchedCount}/{totalCount}
              </span>
              <span>{watchedPercent}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${watchedPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {groupedCategories.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white py-14 text-center dark:border-zinc-700 dark:bg-zinc-900/40">
          <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
            No video resources match your current filters.
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Try clearing your search query or switching category/watch filters.
          </p>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-4 rounded-xl bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 cursor-pointer"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      ) : (
        <div className="space-y-4">
          {groupedCategories.map(({ category, items, catTotal, catWatched }) => {
            const catComplete = catTotal > 0 && catWatched === catTotal;
            return (
              <section
                key={category.id}
                className={`rounded-2xl border p-4 sm:p-5 transition-colors ${
                  catComplete
                    ? "border-emerald-500/30 bg-emerald-500/[0.02] dark:border-emerald-500/25 dark:bg-emerald-500/[0.04]"
                    : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50"
                }`}
              >
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {category.label}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {category.description}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
                    {catWatched}/{catTotal} watched
                  </span>
                </div>

                <div className="space-y-2">
                  {items.map((resource) => {
                    const prev = PREV_RESOURCE_BY_ID.get(resource.id) ?? null;
                    const isUnlocked =
                      !prev || Boolean(watchedResources[prev.id]);
                    return (
                      <ResourceRow
                        key={resource.id}
                        resource={resource}
                        isWatched={Boolean(watchedResources[resource.id])}
                        isUnlocked={isUnlocked}
                        prevTitle={prev?.title ?? null}
                        onToggleWatched={onToggleWatched}
                        onWatchVideo={onWatchVideo}
                      />
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
