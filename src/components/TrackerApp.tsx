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
  Code2,
  Database,
  PlayCircle,
  Search,
  X,
} from "lucide-react";
import { computeBadges } from "@/data/badges";
import {
  ALL_DSA_PROBLEMS,
  DSA_SECTIONS,
  type DsaProblem,
} from "@/data/dsa";
import {
  RESOURCE_CATEGORIES,
  VIDEO_RESOURCES,
  type VideoResource,
} from "@/data/resources";
import { ALL_SQL_PROBLEMS, SQL_SECTIONS } from "@/data/sql50";
import {
  playSectionCompleteSound,
  playTopicCompleteSound,
} from "@/lib/sound";
import {
  EMPTY_TRACKER_STATE,
  getLocalDateKey,
  getTrackerServerSnapshot,
  getTrackerSnapshot,
  saveTrackerState,
  subscribeTrackerStore,
  type TrackerState,
  updateTrackerState,
} from "@/lib/storage";
import { BadgesView } from "./BadgesView";
import { ConfettiOverlay, type ConfettiHandle } from "./ConfettiOverlay";
import { DsaView, type DsaStatusFilter } from "./DsaView";
import {
  ResourcesView,
  type ResourceCategoryFilter,
  type ResourceWatchFilter,
} from "./ResourcesView";
import {
  Sql50View,
  type SqlDifficultyFilter,
  type SqlStatusFilter,
} from "./Sql50View";
import { StatsHeader } from "./StatsHeader";
import { VideoPlayerModal, type ActiveVideo } from "./VideoPlayerModal";

type ActiveTab = "dsa" | "sql50" | "resources";
type VideoTarget =
  | { kind: "resource"; resource: VideoResource }
  | { kind: "dsa"; problem: DsaProblem };

function bumpTodayActivity(prev: TrackerState): Record<string, number> {
  const todayKey = getLocalDateKey();
  const hasRecorded = Object.values(prev.activityByDate).some((v) => v > 0);
  if (!hasRecorded) {
    const existingDone =
      Object.values(prev.dsaStatuses).filter(Boolean).length +
      Object.values(prev.sqlStatuses).filter(Boolean).length +
      Object.values(prev.watchedResources).filter(Boolean).length;
    return {
      [todayKey]: existingDone + 1,
    };
  }
  return {
    ...prev.activityByDate,
    [todayKey]: (prev.activityByDate[todayKey] ?? 0) + 1,
  };
}

const ALL_DSA_SECTIONS_EXPANDED: Record<string, boolean> = Object.fromEntries(
  DSA_SECTIONS.map((s) => [s.id, true]),
);

const ALL_DSA_SECTIONS_COLLAPSED: Record<string, boolean> = Object.fromEntries(
  DSA_SECTIONS.map((s) => [s.id, false]),
);

const ALL_SQL_SECTIONS_EXPANDED: Record<string, boolean> = Object.fromEntries(
  SQL_SECTIONS.map((s) => [s.id, true]),
);

const ALL_SQL_SECTIONS_COLLAPSED: Record<string, boolean> = Object.fromEntries(
  SQL_SECTIONS.map((s) => [s.id, false]),
);

export function TrackerApp() {
  const trackerState = useSyncExternalStore(
    subscribeTrackerStore,
    getTrackerSnapshot,
    getTrackerServerSnapshot,
  );

  const [activeTab, setActiveTab] = useState<ActiveTab>("dsa");
  const [badgesOpen, setBadgesOpen] = useState(false);
  const [videoTarget, setVideoTarget] = useState<VideoTarget | null>(null);

  const [resourceSearchQuery, setResourceSearchQuery] = useState("");
  const deferredResourceSearch = useDeferredValue(resourceSearchQuery);
  const [resourceCategoryFilter, setResourceCategoryFilter] =
    useState<ResourceCategoryFilter>("all");
  const [resourceWatchFilter, setResourceWatchFilter] =
    useState<ResourceWatchFilter>("all");

  const [dsaSearchQuery, setDsaSearchQuery] = useState("");
  const deferredDsaSearch = useDeferredValue(dsaSearchQuery);
  const [dsaSectionFilter, setDsaSectionFilter] = useState("all");
  const [dsaStatusFilter, setDsaStatusFilter] =
    useState<DsaStatusFilter>("all");
  const [expandedDsaSections, setExpandedDsaSections] = useState<
    Record<string, boolean>
  >(() => ({
    "dsa-sec-1": true,
  }));

  const [sqlSearchQuery, setSqlSearchQuery] = useState("");
  const deferredSqlSearch = useDeferredValue(sqlSearchQuery);
  const [sqlSectionFilter, setSqlSectionFilter] = useState("all");
  const [sqlDifficultyFilter, setSqlDifficultyFilter] =
    useState<SqlDifficultyFilter>("all");
  const [sqlStatusFilter, setSqlStatusFilter] =
    useState<SqlStatusFilter>("all");
  const [expandedSqlSections, setExpandedSqlSections] = useState<
    Record<string, boolean>
  >(() => ({
    "sql-sec-1": true,
  }));

  const [toast, setToast] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const confettiRef = useRef<ConfettiHandle>(null);

  // '/' keyboard shortcut to focus search, 'Escape' closes modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (videoTarget) {
          setVideoTarget(null);
          return;
        }
        if (badgesOpen) {
          setBadgesOpen(false);
          return;
        }
      }
      if (
        e.key === "/" &&
        !badgesOpen &&
        !videoTarget &&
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
  }, [badgesOpen, videoTarget]);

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

  const notifyNewBadges = useCallback(
    (prevState: TrackerState | null, nextState: TrackerState | null): boolean => {
      if (!prevState || !nextState) return false;
      const prevUnlocked = new Set(
        computeBadges(prevState)
          .filter((b) => b.unlocked)
          .map((b) => b.id),
      );
      const newlyUnlocked = computeBadges(nextState).filter(
        (b) => b.unlocked && !prevUnlocked.has(b.id),
      );
      if (newlyUnlocked.length > 0) {
        const names = newlyUnlocked.map((b) => b.title).join(", ");
        showToast(`Badge unlocked: ${names}`);
        return true;
      }
      return false;
    },
    [showToast],
  );

  const handleToggleWatched = useCallback(
    (
      resourceId: string,
      nextWatched: boolean,
      origin?: { x: number; y: number },
    ) => {
      const targetIndex = VIDEO_RESOURCES.findIndex((r) => r.id === resourceId);
      if (targetIndex === -1) return;
      const targetResource = VIDEO_RESOURCES[targetIndex];

      let didChange = false;
      let categoryJustCompleted = false;
      let soundOn = true;
      let prevState: TrackerState | null = null;
      let nextState: TrackerState | null = null;

      updateTrackerState((prev) => {
        prevState = prev;
        soundOn = prev.soundEnabled;

        if (nextWatched && targetIndex > 0) {
          const prevResource = VIDEO_RESOURCES[targetIndex - 1];
          if (!prev.watchedResources[prevResource.id]) {
            return prev;
          }
        }

        didChange = true;
        const nextWatchedMap = { ...prev.watchedResources };
        if (!nextWatched) {
          for (let i = targetIndex; i < VIDEO_RESOURCES.length; i += 1) {
            delete nextWatchedMap[VIDEO_RESOURCES[i].id];
          }
        } else {
          nextWatchedMap[resourceId] = true;
          const categoryVideos = VIDEO_RESOURCES.filter(
            (r) => r.category === targetResource.category,
          );
          if (categoryVideos.every((r) => nextWatchedMap[r.id] === true)) {
            categoryJustCompleted = true;
          }
        }
        nextState = {
          ...prev,
          watchedResources: nextWatchedMap,
          activityByDate: nextWatched
            ? bumpTodayActivity(prev)
            : prev.activityByDate,
        };
        return nextState;
      });

      if (didChange && nextWatched) {
        triggerCompletionEffects(origin, categoryJustCompleted, soundOn);
        const badgeFired = notifyNewBadges(prevState, nextState);
        if (!badgeFired && targetIndex + 1 < VIDEO_RESOURCES.length) {
          const nextRes = VIDEO_RESOURCES[targetIndex + 1];
          showToast(
            `Unlocked #${String(nextRes.order).padStart(2, "0")}: ${nextRes.title}`,
          );
        }
      }
    },
    [triggerCompletionEffects, notifyNewBadges, showToast],
  );

  const handleToggleDsaProblem = useCallback(
    (
      problemId: string,
      nextDone: boolean,
      origin?: { x: number; y: number },
    ) => {
      let sectionJustCompleted = false;
      let soundOn = true;
      let prevState: TrackerState | null = null;
      let nextState: TrackerState | null = null;
      const targetProblem = ALL_DSA_PROBLEMS.find((p) => p.id === problemId);

      updateTrackerState((prev) => {
        prevState = prev;
        soundOn = prev.soundEnabled;
        const nextDsaStatuses = { ...prev.dsaStatuses };
        if (!nextDone) {
          delete nextDsaStatuses[problemId];
        } else {
          nextDsaStatuses[problemId] = true;
          if (targetProblem) {
            const sectionProblems = ALL_DSA_PROBLEMS.filter(
              (p) => p.sectionId === targetProblem.sectionId,
            );
            if (sectionProblems.every((p) => nextDsaStatuses[p.id] === true)) {
              sectionJustCompleted = true;
            }
          }
        }
        nextState = {
          ...prev,
          dsaStatuses: nextDsaStatuses,
          activityByDate: nextDone
            ? bumpTodayActivity(prev)
            : prev.activityByDate,
        };
        return nextState;
      });

      if (nextDone) {
        triggerCompletionEffects(origin, sectionJustCompleted, soundOn);
        notifyNewBadges(prevState, nextState);
      }
    },
    [triggerCompletionEffects, notifyNewBadges],
  );

  const handleToggleDsaSection = useCallback((sectionId: string) => {
    setExpandedDsaSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  }, []);

  const handleToggleSqlProblem = useCallback(
    (
      problemId: string,
      nextDone: boolean,
      origin?: { x: number; y: number },
    ) => {
      let sectionJustCompleted = false;
      let soundOn = true;
      let prevState: TrackerState | null = null;
      let nextState: TrackerState | null = null;
      const targetProblem = ALL_SQL_PROBLEMS.find((p) => p.id === problemId);

      updateTrackerState((prev) => {
        prevState = prev;
        soundOn = prev.soundEnabled;
        const nextSqlStatuses = { ...prev.sqlStatuses };
        if (!nextDone) {
          delete nextSqlStatuses[problemId];
        } else {
          nextSqlStatuses[problemId] = true;
          if (targetProblem) {
            const sectionProblems = ALL_SQL_PROBLEMS.filter(
              (p) => p.sectionId === targetProblem.sectionId,
            );
            if (sectionProblems.every((p) => nextSqlStatuses[p.id] === true)) {
              sectionJustCompleted = true;
            }
          }
        }
        nextState = {
          ...prev,
          sqlStatuses: nextSqlStatuses,
          activityByDate: nextDone
            ? bumpTodayActivity(prev)
            : prev.activityByDate,
        };
        return nextState;
      });

      if (nextDone) {
        triggerCompletionEffects(origin, sectionJustCompleted, soundOn);
        notifyNewBadges(prevState, nextState);
      }
    },
    [triggerCompletionEffects, notifyNewBadges],
  );

  const handleToggleSqlSection = useCallback((sectionId: string) => {
    setExpandedSqlSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  }, []);

  const handleToggleSound = useCallback(() => {
    updateTrackerState((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  }, []);

  const handleReset = useCallback(() => {
    saveTrackerState({
      ...EMPTY_TRACKER_STATE,
      soundEnabled: trackerState.soundEnabled,
    });
    showToast("Progress reset");
  }, [showToast, trackerState.soundEnabled]);

  const clearResourceFilters = () => {
    setResourceCategoryFilter("all");
    setResourceWatchFilter("all");
    setResourceSearchQuery("");
  };

  const clearDsaFilters = () => {
    setDsaSectionFilter("all");
    setDsaStatusFilter("all");
    setDsaSearchQuery("");
  };

  const clearSqlFilters = () => {
    setSqlSectionFilter("all");
    setSqlDifficultyFilter("all");
    setSqlStatusFilter("all");
    setSqlSearchQuery("");
  };

  const watchedResourcesCount = useMemo(
    () =>
      VIDEO_RESOURCES.filter((r) => Boolean(trackerState.watchedResources[r.id]))
        .length,
    [trackerState.watchedResources],
  );

  const solvedDsaCount = useMemo(
    () =>
      ALL_DSA_PROBLEMS.filter((p) => Boolean(trackerState.dsaStatuses[p.id]))
        .length,
    [trackerState.dsaStatuses],
  );

  const solvedSqlCount = useMemo(
    () =>
      ALL_SQL_PROBLEMS.filter((p) => Boolean(trackerState.sqlStatuses[p.id]))
        .length,
    [trackerState.sqlStatuses],
  );

  const badges = useMemo(() => computeBadges(trackerState), [trackerState]);
  const unlockedBadgesCount = useMemo(
    () => badges.filter((b) => b.unlocked).length,
    [badges],
  );

  const handleWatchResource = useCallback((resource: VideoResource) => {
    setVideoTarget({ kind: "resource", resource });
  }, []);

  const handleWatchDsaVideo = useCallback((problem: DsaProblem) => {
    if (!problem.youtubeUrl) return;
    setVideoTarget({ kind: "dsa", problem });
  }, []);

  const activeVideo: ActiveVideo | null = useMemo(() => {
    if (!videoTarget) return null;
    if (videoTarget.kind === "resource") {
      const { resource } = videoTarget;
      const isDone = Boolean(trackerState.watchedResources[resource.id]);
      return {
        id: resource.id,
        title: resource.title,
        url: resource.url,
        subtitle: `AI Resources · #${String(resource.order).padStart(2, "0")}`,
        isDone,
        doneLabel: isDone ? "Watched" : "Mark as Watched",
      };
    }
    const { problem } = videoTarget;
    if (!problem.youtubeUrl) return null;
    const isDone = Boolean(trackerState.dsaStatuses[problem.id]);
    return {
      id: problem.id,
      title: problem.title,
      url: problem.youtubeUrl,
      subtitle: `DSA Sheet · #${String(problem.order).padStart(3, "0")}`,
      isDone,
      doneLabel: isDone ? "Solved" : "Mark as Solved",
    };
  }, [
    videoTarget,
    trackerState.watchedResources,
    trackerState.dsaStatuses,
  ]);

  const handleToggleActiveVideoDone = useCallback(
    (origin?: { x: number; y: number }) => {
      if (!videoTarget) return;
      if (videoTarget.kind === "resource") {
        const isDone = Boolean(
          trackerState.watchedResources[videoTarget.resource.id],
        );
        handleToggleWatched(videoTarget.resource.id, !isDone, origin);
      } else {
        const isDone = Boolean(
          trackerState.dsaStatuses[videoTarget.problem.id],
        );
        handleToggleDsaProblem(videoTarget.problem.id, !isDone, origin);
      }
    },
    [
      videoTarget,
      trackerState.watchedResources,
      trackerState.dsaStatuses,
      handleToggleWatched,
      handleToggleDsaProblem,
    ],
  );

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      <ConfettiOverlay ref={confettiRef} />

      <StatsHeader
        dsaSolved={solvedDsaCount}
        dsaTotal={ALL_DSA_PROBLEMS.length}
        sqlSolved={solvedSqlCount}
        sqlTotal={ALL_SQL_PROBLEMS.length}
        resourcesWatched={watchedResourcesCount}
        resourcesTotal={VIDEO_RESOURCES.length}
        activityByDate={trackerState.activityByDate}
        soundEnabled={trackerState.soundEnabled}
        unlockedBadgesCount={unlockedBadgesCount}
        totalBadgesCount={badges.length}
        onOpenBadges={() => setBadgesOpen(true)}
        onToggleSound={handleToggleSound}
        onReset={handleReset}
      />

      {/* Top Tabs: DSA, SQL 50 & AI Resources */}
      <div
        role="tablist"
        aria-label="Tracker views"
        className="mt-5 inline-flex w-full sm:w-auto items-center gap-1 rounded-xl border border-zinc-200 bg-white p-1 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/60"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "dsa"}
          onClick={() => setActiveTab("dsa")}
          className={`flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === "dsa"
              ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          }`}
        >
          <Code2 className="h-3.5 w-3.5" />
          <span>DSA</span>
          <span
            className={`rounded-md px-1.5 py-0.2 font-mono text-[10px] tabular-nums ${
              activeTab === "dsa"
                ? "bg-white/15 text-white dark:bg-zinc-900/15 dark:text-zinc-900"
                : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
            }`}
          >
            {solvedDsaCount}/{ALL_DSA_PROBLEMS.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "sql50"}
          onClick={() => setActiveTab("sql50")}
          className={`flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === "sql50"
              ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          }`}
        >
          <Database className="h-3.5 w-3.5" />
          <span>SQL 50</span>
          <span
            className={`rounded-md px-1.5 py-0.2 font-mono text-[10px] tabular-nums ${
              activeTab === "sql50"
                ? "bg-white/15 text-white dark:bg-zinc-900/15 dark:text-zinc-900"
                : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
            }`}
          >
            {solvedSqlCount}/{ALL_SQL_PROBLEMS.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "resources"}
          onClick={() => setActiveTab("resources")}
          className={`flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === "resources"
              ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          }`}
        >
          <PlayCircle className="h-3.5 w-3.5" />
          <span>AI Resources</span>
          <span
            className={`rounded-md px-1.5 py-0.2 font-mono text-[10px] tabular-nums ${
              activeTab === "resources"
                ? "bg-white/15 text-white dark:bg-zinc-900/15 dark:text-zinc-900"
                : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
            }`}
          >
            {watchedResourcesCount}/{VIDEO_RESOURCES.length}
          </span>
        </button>
      </div>

      {/* Sticky Search & Filter Toolbar */}
      {activeTab === "dsa" ? (
        <div className="sticky top-0 z-20 -mx-4 mt-4 border-y border-zinc-200/80 bg-zinc-50/90 px-4 py-3 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border sm:px-4 dark:border-zinc-800 dark:bg-zinc-950/90">
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={dsaSearchQuery}
                  onChange={(e) => setDsaSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setDsaSearchQuery("");
                  }}
                  placeholder='Search 267 DSA problems (press "/")...'
                  aria-label="Search DSA problems"
                  className="w-full rounded-xl border border-zinc-200 bg-white py-1.5 pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                />
                {dsaSearchQuery ? (
                  <button
                    type="button"
                    onClick={() => setDsaSearchQuery("")}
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
                  onClick={() =>
                    setExpandedDsaSections(ALL_DSA_SECTIONS_EXPANDED)
                  }
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <ChevronsUpDown className="h-3.5 w-3.5" />
                  Expand all
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedDsaSections(ALL_DSA_SECTIONS_COLLAPSED)
                  }
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <ChevronsDownUp className="h-3.5 w-3.5" />
                  Collapse all
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <select
                value={dsaSectionFilter}
                onChange={(e) => setDsaSectionFilter(e.target.value)}
                aria-label="Filter by DSA section"
                className="max-w-full rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <option value="all">
                  All Sections ({DSA_SECTIONS.length})
                </option>
                {DSA_SECTIONS.map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    {sec.title}
                  </option>
                ))}
              </select>

              <span className="mx-1 hidden h-4 w-px bg-zinc-300 sm:inline-block dark:bg-zinc-700" />

              {(
                [
                  { value: "all", label: "Any Status" },
                  { value: "todo", label: "Pending" },
                  { value: "done", label: "Done" },
                ] as { value: DsaStatusFilter; label: string }[]
              ).map((s) => {
                const active = dsaStatusFilter === s.value;
                return (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setDsaStatusFilter(s.value)}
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
      ) : activeTab === "sql50" ? (
        <div className="sticky top-0 z-20 -mx-4 mt-4 border-y border-zinc-200/80 bg-zinc-50/90 px-4 py-3 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border sm:px-4 dark:border-zinc-800 dark:bg-zinc-950/90">
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={sqlSearchQuery}
                  onChange={(e) => setSqlSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setSqlSearchQuery("");
                  }}
                  placeholder='Search 50 SQL problems (press "/")...'
                  aria-label="Search SQL 50 problems"
                  className="w-full rounded-xl border border-zinc-200 bg-white py-1.5 pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-cyan-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                />
                {sqlSearchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSqlSearchQuery("")}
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
                  onClick={() =>
                    setExpandedSqlSections(ALL_SQL_SECTIONS_EXPANDED)
                  }
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <ChevronsUpDown className="h-3.5 w-3.5" />
                  Expand all
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedSqlSections(ALL_SQL_SECTIONS_COLLAPSED)
                  }
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <ChevronsDownUp className="h-3.5 w-3.5" />
                  Collapse all
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <select
                value={sqlSectionFilter}
                onChange={(e) => setSqlSectionFilter(e.target.value)}
                aria-label="Filter by SQL 50 section"
                className="max-w-full rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 focus:border-cyan-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <option value="all">
                  All Sections ({SQL_SECTIONS.length})
                </option>
                {SQL_SECTIONS.map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    {sec.number}. {sec.title}
                  </option>
                ))}
              </select>

              <span className="mx-1 hidden h-4 w-px bg-zinc-300 sm:inline-block dark:bg-zinc-700" />

              {(["all", "Easy", "Medium", "Hard"] as SqlDifficultyFilter[]).map(
                (diff) => {
                  const active = sqlDifficultyFilter === diff;
                  return (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => setSqlDifficultyFilter(diff)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                          : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                      }`}
                    >
                      {diff === "all" ? "All Levels" : diff}
                    </button>
                  );
                },
              )}

              <span className="mx-1 hidden h-4 w-px bg-zinc-300 sm:inline-block dark:bg-zinc-700" />

              {(
                [
                  { value: "all", label: "Any Status" },
                  { value: "todo", label: "Pending" },
                  { value: "done", label: "Done" },
                ] as { value: SqlStatusFilter; label: string }[]
              ).map((s) => {
                const active = sqlStatusFilter === s.value;
                return (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setSqlStatusFilter(s.value)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-cyan-600 text-white dark:bg-cyan-500"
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
      ) : (
        <div className="sticky top-0 z-20 -mx-4 mt-4 border-y border-zinc-200/80 bg-zinc-50/90 px-4 py-3 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border sm:px-4 dark:border-zinc-800 dark:bg-zinc-950/90">
          <div className="flex flex-col gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={resourceSearchQuery}
                onChange={(e) => setResourceSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setResourceSearchQuery("");
                }}
                placeholder='Search AI video resources (press "/")...'
                aria-label="Search AI video resources"
                className="w-full rounded-xl border border-zinc-200 bg-white py-1.5 pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
              />
              {resourceSearchQuery ? (
                <button
                  type="button"
                  onClick={() => setResourceSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setResourceCategoryFilter("all")}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  resourceCategoryFilter === "all"
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                }`}
              >
                All ({VIDEO_RESOURCES.length})
              </button>
              {RESOURCE_CATEGORIES.map((cat) => {
                const active = resourceCategoryFilter === cat.id;
                const count = VIDEO_RESOURCES.filter(
                  (r) => r.category === cat.id,
                ).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      setResourceCategoryFilter(active ? "all" : cat.id)
                    }
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                        : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    }`}
                  >
                    {cat.label} ({count})
                  </button>
                );
              })}

              <span className="mx-1 hidden h-4 w-px bg-zinc-300 sm:inline-block dark:bg-zinc-700" />

              {(
                [
                  { value: "all", label: "Any" },
                  { value: "unwatched", label: "Unwatched" },
                  { value: "watched", label: "Watched" },
                ] as { value: ResourceWatchFilter; label: string }[]
              ).map((w) => {
                const active = resourceWatchFilter === w.value;
                return (
                  <button
                    key={w.value}
                    type="button"
                    onClick={() => setResourceWatchFilter(w.value)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-indigo-600 text-white dark:bg-indigo-500"
                        : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                    }`}
                  >
                    {w.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="mt-6">
        {activeTab === "dsa" ? (
          <DsaView
            dsaStatuses={trackerState.dsaStatuses}
            expandedSections={expandedDsaSections}
            searchQuery={deferredDsaSearch}
            sectionFilter={dsaSectionFilter}
            statusFilter={dsaStatusFilter}
            onToggleSection={handleToggleDsaSection}
            onToggleProblem={handleToggleDsaProblem}
            onWatchVideo={handleWatchDsaVideo}
            onClearFilters={clearDsaFilters}
          />
        ) : activeTab === "sql50" ? (
          <Sql50View
            sqlStatuses={trackerState.sqlStatuses}
            expandedSections={expandedSqlSections}
            searchQuery={deferredSqlSearch}
            sectionFilter={sqlSectionFilter}
            difficultyFilter={sqlDifficultyFilter}
            statusFilter={sqlStatusFilter}
            onToggleSection={handleToggleSqlSection}
            onToggleProblem={handleToggleSqlProblem}
            onClearFilters={clearSqlFilters}
          />
        ) : (
          <ResourcesView
            watchedResources={trackerState.watchedResources}
            searchQuery={deferredResourceSearch}
            categoryFilter={resourceCategoryFilter}
            watchFilter={resourceWatchFilter}
            onToggleWatched={handleToggleWatched}
            onWatchVideo={handleWatchResource}
            onClearFilters={clearResourceFilters}
          />
        )}
      </div>

      {/* In-app YouTube Player Modal */}
      {activeVideo ? (
        <VideoPlayerModal
          video={activeVideo}
          onToggleDone={handleToggleActiveVideoDone}
          onClose={() => setVideoTarget(null)}
        />
      ) : null}

      {/* Badges Modal */}
      {badgesOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Achievement Badges"
          onClick={() => setBadgesOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-zinc-950/60 p-4 pt-10 backdrop-blur-xs sm:p-6 sm:pt-14"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl border border-zinc-200 bg-zinc-50 p-4 shadow-2xl sm:p-6 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <BadgesView
              badges={badges}
              onClose={() => setBadgesOpen(false)}
            />
          </div>
        </div>
      ) : null}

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
