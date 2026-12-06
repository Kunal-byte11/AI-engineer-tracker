"use client";

import {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ChevronsDownUp,
  ChevronsUpDown,
  Search,
  X,
} from "lucide-react";
import {
  ALL_SUBTOPICS,
  CURRICULUM_SECTIONS,
  FDE_CONTINUOUS_SECTION_ID,
  PRIORITY_META,
  ROADMAP_PHASES,
  type Priority,
  type SubtopicItem,
  type TopicStatus,
} from "@/data/curriculum";
import {
  playSectionCompleteSound,
  playTopicCompleteSound,
} from "@/lib/sound";
import {
  computeProgressStats,
  EMPTY_TRACKER_STATE,
  getTrackerServerSnapshot,
  getTrackerSnapshot,
  saveTrackerState,
  subscribeTrackerStore,
  updateTrackerState,
} from "@/lib/storage";
import { ConfettiOverlay, type ConfettiHandle } from "./ConfettiOverlay";
import { RoadmapView } from "./RoadmapView";
import { StatsHeader } from "./StatsHeader";

type PriorityFilter = "all" | Priority;
type StatusFilter = "all" | TopicStatus;

const ALL_PHASES_EXPANDED: Record<string, boolean> = {
  ...Object.fromEntries(ROADMAP_PHASES.map((p) => [p.id, true])),
  [FDE_CONTINUOUS_SECTION_ID]: true,
};

const ALL_PHASES_COLLAPSED: Record<string, boolean> = {
  ...Object.fromEntries(ROADMAP_PHASES.map((p) => [p.id, false])),
  [FDE_CONTINUOUS_SECTION_ID]: false,
};

const SUBTOPIC_TO_SECTION = new Map<string, string>(
  ALL_SUBTOPICS.map((t) => [t.id, t.sectionId]),
);

const SECTION_SUBTOPIC_IDS = new Map<string, string[]>(
  CURRICULUM_SECTIONS.map((s) => [
    s.id,
    s.groups.flatMap((g) => g.subtopics.map((st) => st.id)),
  ]),
);

export function TrackerApp() {
  const trackerState = useSyncExternalStore(
    subscribeTrackerStore,
    getTrackerSnapshot,
    getTrackerServerSnapshot,
  );

  const [searchQuery, setSearchQuery] = useState("");
  const deferredSearch = useDeferredValue(searchQuery);
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [expandedPhases, setExpandedPhases] = useState<Record<string, boolean>>(
    () => ({
      "phase-1": true,
    }),
  );
  const [toast, setToast] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const confettiRef = useRef<ConfettiHandle>(null);

  // '/' keyboard shortcut to focus search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  const triggerCompletionEffects = useCallback(
    (
      origin: { x: number; y: number } | undefined,
      isSectionComplete: boolean,
      soundEnabled: boolean,
    ) => {
      const x =
        origin?.x ??
        (typeof window !== "undefined" ? window.innerWidth / 2 : 0);
      const y =
        origin?.y ??
        (typeof window !== "undefined" ? window.innerHeight / 3 : 0);

      confettiRef.current?.burst(
        x,
        y,
        isSectionComplete ? "section" : "normal",
      );

      if (soundEnabled) {
        if (isSectionComplete) {
          playSectionCompleteSound();
        } else {
          playTopicCompleteSound();
        }
      }
    },
    [],
  );

  const handleToggleSubtopic = useCallback(
    (
      subtopicId: string,
      nextStatus: TopicStatus,
      origin?: { x: number; y: number },
    ) => {
      let sectionJustCompleted = false;
      let soundOn = true;

      updateTrackerState((prev) => {
        soundOn = prev.soundEnabled;
        const nextStatuses = { ...prev.statuses };
        if (nextStatus === "todo") {
          delete nextStatuses[subtopicId];
        } else {
          nextStatuses[subtopicId] = "done";
          const secId = SUBTOPIC_TO_SECTION.get(subtopicId);
          const secSubtopics = secId
            ? SECTION_SUBTOPIC_IDS.get(secId)
            : undefined;
          if (
            secSubtopics &&
            secSubtopics.every((id) => nextStatuses[id] === "done")
          ) {
            sectionJustCompleted = true;
          }
        }
        return { ...prev, statuses: nextStatuses };
      });

      if (nextStatus === "done") {
        triggerCompletionEffects(origin, sectionJustCompleted, soundOn);
      }
    },
    [triggerCompletionEffects],
  );

  const handleBatchStatusChange = useCallback(
    (
      subtopicIds: string[],
      status: TopicStatus,
      origin?: { x: number; y: number },
    ) => {
      let soundOn = true;
      updateTrackerState((prev) => {
        soundOn = prev.soundEnabled;
        const nextStatuses = { ...prev.statuses };
        for (const id of subtopicIds) {
          if (status === "todo") {
            delete nextStatuses[id];
          } else {
            nextStatuses[id] = "done";
          }
        }
        return { ...prev, statuses: nextStatuses };
      });

      if (status === "done" && subtopicIds.length > 0) {
        triggerCompletionEffects(origin, true, soundOn);
      }
    },
    [triggerCompletionEffects],
  );

  const handleToggleSound = useCallback(() => {
    updateTrackerState((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  }, []);

  const handleTogglePhase = useCallback((phaseId: string) => {
    setExpandedPhases((prev) => ({
      ...prev,
      [phaseId]: !prev[phaseId],
    }));
  }, []);

  const handleReset = useCallback(() => {
    saveTrackerState({
      ...EMPTY_TRACKER_STATE,
      soundEnabled: trackerState.soundEnabled,
    });
    showToast("Progress reset");
  }, [showToast, trackerState.soundEnabled]);

  const overallStats = useMemo(
    () => computeProgressStats(ALL_SUBTOPICS, trackerState.statuses),
    [trackerState.statuses],
  );

  const normalizedQuery = deferredSearch.trim().toLowerCase();

  const matchesFilter = useCallback(
    (subtopic: SubtopicItem) => {
      if (priorityFilter !== "all" && subtopic.priority !== priorityFilter) {
        return false;
      }
      const status = trackerState.statuses[subtopic.id] ?? "todo";
      if (statusFilter !== "all" && status !== statusFilter) {
        return false;
      }
      if (normalizedQuery) {
        const haystack = `${subtopic.groupTitle} ${subtopic.title} ${
          subtopic.subsection ?? ""
        }`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }
      return true;
    },
    [priorityFilter, statusFilter, trackerState.statuses, normalizedQuery],
  );

  const totalVisibleCount = useMemo(
    () => ALL_SUBTOPICS.filter(matchesFilter).length,
    [matchesFilter],
  );

  const hasActiveFilters =
    priorityFilter !== "all" ||
    statusFilter !== "all" ||
    normalizedQuery.length > 0;

  const clearFilters = () => {
    setPriorityFilter("all");
    setStatusFilter("all");
    setSearchQuery("");
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      <ConfettiOverlay ref={confettiRef} />

      <StatsHeader
        stats={overallStats}
        soundEnabled={trackerState.soundEnabled}
        onToggleSound={handleToggleSound}
        onReset={handleReset}
      />

      {/* Sticky Search & Filter Toolbar */}
      <div className="sticky top-0 z-20 -mx-4 mt-5 border-y border-zinc-200/80 bg-zinc-50/90 px-4 py-3 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border sm:px-4 dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="flex flex-col gap-3">
          {/* Search + Expand/Collapse */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearchQuery("");
                }}
                placeholder='Search topics or subtopics (press "/")...'
                aria-label="Search topics or subtopics"
                className="w-full rounded-xl border border-zinc-200 bg-white py-1.5 pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setExpandedPhases(ALL_PHASES_EXPANDED)}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
              >
                <ChevronsUpDown className="h-3.5 w-3.5" />
                Expand all
              </button>
              <button
                type="button"
                onClick={() => setExpandedPhases(ALL_PHASES_COLLAPSED)}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
              >
                <ChevronsDownUp className="h-3.5 w-3.5" />
                Collapse all
              </button>
            </div>
          </div>

          {/* Priority & Status Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPriorityFilter("all")}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                priorityFilter === "all"
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
              }`}
            >
              All ({overallStats.total})
            </button>
            {(["must", "often", "bonus"] as Priority[]).map((p) => {
              const meta = PRIORITY_META[p];
              const count = overallStats.byPriority[p].total;
              const active = priorityFilter === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriorityFilter(active ? "all" : p)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                      : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  }`}
                >
                  {meta.emoji} {meta.label} ({count})
                </button>
              );
            })}

            <span className="mx-1 hidden h-4 w-px bg-zinc-300 sm:inline-block dark:bg-zinc-700" />

            {(
              [
                { value: "all", label: "Any Status" },
                { value: "todo", label: "Todo" },
                { value: "done", label: "Done" },
              ] as { value: StatusFilter; label: string }[]
            ).map((s) => {
              const active = statusFilter === s.value;
              return (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => setStatusFilter(s.value)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-indigo-600 text-white dark:bg-indigo-500"
                      : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-6">
        {totalVisibleCount === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white py-14 text-center dark:border-zinc-700 dark:bg-zinc-900/40">
            <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
              No subtopics match your current filters.
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Try clearing your search query or switching priority/status
              filters.
            </p>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 rounded-xl bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 cursor-pointer"
              >
                Clear filters
              </button>
            ) : null}
          </div>
        ) : (
          <RoadmapView
            statuses={trackerState.statuses}
            expandedPhases={expandedPhases}
            forceExpandAll={hasActiveFilters}
            onTogglePhase={handleTogglePhase}
            matchesFilter={matchesFilter}
            onToggleSubtopic={handleToggleSubtopic}
            onBatchStatusChange={handleBatchStatusChange}
          />
        )}
      </div>

      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white shadow-lg dark:border-zinc-700 dark:bg-zinc-800"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}
