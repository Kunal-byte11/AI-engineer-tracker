"use client";

import { useMemo } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  Sparkles,
} from "lucide-react";
import {
  CURRICULUM_SECTIONS,
  FDE_CONTINUOUS_SECTION_ID,
  ROADMAP_PHASES,
  type CurriculumSection,
  type SubtopicItem,
  type TopicGroup,
  type TopicStatus,
} from "@/data/curriculum";
import { computeProgressStats } from "@/lib/storage";
import { TopicGroupCard } from "./TopicGroupCard";

interface RoadmapViewProps {
  statuses: Record<string, TopicStatus>;
  expandedPhases: Record<string, boolean>;
  forceExpandAll: boolean;
  onTogglePhase: (phaseId: string) => void;
  matchesFilter: (subtopic: SubtopicItem) => boolean;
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

function renderSectionGroups(
  sec: CurriculumSection,
  visibleGroups: { group: TopicGroup; visibleSubtopics: SubtopicItem[] }[],
  statuses: Record<string, TopicStatus>,
  onToggleSubtopic: RoadmapViewProps["onToggleSubtopic"],
  onBatchStatusChange: RoadmapViewProps["onBatchStatusChange"],
) {
  const subsections: {
    name: string | null;
    items: { group: TopicGroup; visibleSubtopics: SubtopicItem[] }[];
  }[] = [];

  for (const fg of visibleGroups) {
    const subName = fg.group.subsection ?? null;
    const last = subsections[subsections.length - 1];
    if (!last || last.name !== subName) {
      subsections.push({ name: subName, items: [fg] });
    } else {
      last.items.push(fg);
    }
  }

  return (
    <div key={sec.id} className="space-y-3">
      <div className="flex flex-wrap items-baseline gap-2 px-1">
        <span className="font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
          Section {sec.number}
        </span>
        <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
          {sec.title}
        </span>
        {sec.subtitle ? (
          <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
            — {sec.subtitle}
          </span>
        ) : null}
      </div>

      {subsections.map((sub, idx) => (
        <div key={sub.name ?? `sub-${idx}`} className="space-y-2.5">
          {sub.name ? (
            <h4 className="px-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {sub.name}
            </h4>
          ) : null}
          <div className="space-y-2.5">
            {sub.items.map(({ group, visibleSubtopics }) => (
              <TopicGroupCard
                key={group.id}
                group={group}
                visibleSubtopics={visibleSubtopics}
                statuses={statuses}
                onToggleSubtopic={onToggleSubtopic}
                onBatchStatusChange={onBatchStatusChange}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function RoadmapView({
  statuses,
  expandedPhases,
  forceExpandAll,
  onTogglePhase,
  matchesFilter,
  onToggleSubtopic,
  onBatchStatusChange,
}: RoadmapViewProps) {
  const sectionMap = useMemo(() => {
    const map = new Map<string, CurriculumSection>();
    for (const sec of CURRICULUM_SECTIONS) {
      map.set(sec.id, sec);
    }
    return map;
  }, []);

  const phaseData = useMemo(() => {
    return ROADMAP_PHASES.map((phase) => {
      const sections = phase.sectionIds
        .map((id) => sectionMap.get(id))
        .filter((s): s is CurriculumSection => Boolean(s));
      const allSubtopics = sections.flatMap((s) =>
        s.groups.flatMap((g) => g.subtopics),
      );
      const visibleCount = allSubtopics.filter(matchesFilter).length;
      const stats = computeProgressStats(allSubtopics, statuses);
      const isComplete = stats.total > 0 && stats.completed === stats.total;
      return {
        phase,
        sections,
        visibleCount,
        stats,
        isComplete,
      };
    });
  }, [sectionMap, matchesFilter, statuses]);

  const firstIncompletePhaseId = useMemo(() => {
    const found = phaseData.find((p) => !p.isComplete);
    return found ? found.phase.id : null;
  }, [phaseData]);

  const fdeSection = sectionMap.get(FDE_CONTINUOUS_SECTION_ID);
  const fdeAllSubtopics = useMemo(
    () => (fdeSection ? fdeSection.groups.flatMap((g) => g.subtopics) : []),
    [fdeSection],
  );
  const fdeVisibleGroups = useMemo(() => {
    if (!fdeSection) return [];
    return fdeSection.groups
      .map((group) => ({
        group,
        visibleSubtopics: group.subtopics.filter(matchesFilter),
      }))
      .filter((fg) => fg.visibleSubtopics.length > 0);
  }, [fdeSection, matchesFilter]);
  const fdeVisibleCount = useMemo(
    () =>
      fdeVisibleGroups.reduce(
        (acc, fg) => acc + fg.visibleSubtopics.length,
        0,
      ),
    [fdeVisibleGroups],
  );
  const fdeStats = useMemo(
    () =>
      fdeSection ? computeProgressStats(fdeAllSubtopics, statuses) : null,
    [fdeSection, fdeAllSubtopics, statuses],
  );

  const isFdeExpanded =
    forceExpandAll || Boolean(expandedPhases[FDE_CONTINUOUS_SECTION_ID]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-1.5 rounded-2xl border border-indigo-500/25 bg-indigo-500/[0.06] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-indigo-500/30 dark:bg-indigo-500/10">
        <div className="flex items-start gap-3">
          <Compass className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Suggested Order of Learning (8 Phases)
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Follow sequentially from backend foundations to RAG, agents,
              evals, and deployment — saving fine-tuning for last.
            </p>
          </div>
        </div>
      </div>

      <div className="relative space-y-3">
        {phaseData.map(
          ({ phase, sections, visibleCount, stats, isComplete }) => {
            if (visibleCount === 0) return null;

            const isCurrent = phase.id === firstIncompletePhaseId;
            const isExpanded =
              forceExpandAll || Boolean(expandedPhases[phase.id]);

            return (
              <div
                key={phase.id}
                className={`rounded-2xl border transition-colors ${
                  isCurrent
                    ? "border-indigo-500/40 bg-white shadow-sm dark:border-indigo-500/40 dark:bg-zinc-900/80"
                    : isComplete
                      ? "border-emerald-500/30 bg-emerald-500/[0.02] dark:border-emerald-500/25 dark:bg-emerald-500/[0.04]"
                      : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onTogglePhase(phase.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full flex-col gap-3 p-4 text-left sm:flex-row sm:items-center sm:justify-between sm:px-5 cursor-pointer"
                >
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <div
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                        isComplete
                          ? "bg-emerald-600 text-white dark:bg-emerald-500"
                          : isCurrent
                            ? "bg-indigo-600 text-white dark:bg-indigo-500"
                            : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {isComplete ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        phase.phaseNumber
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {phase.title}
                        </span>
                        <span className="rounded-md border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                          {phase.badge}
                        </span>
                        {isCurrent ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/15 px-2 py-0.5 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                            <Sparkles className="h-3 w-3" />
                            Current Focus
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                        {phase.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pl-11 sm:pl-0 shrink-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400 tabular-nums">
                        {stats.completed}/{stats.total}
                      </span>
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            isComplete ? "bg-emerald-500" : "bg-indigo-500"
                          }`}
                          style={{ width: `${stats.percentCompleted}%` }}
                        />
                      </div>
                    </div>

                    <span className="text-zinc-400">
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </span>
                  </div>
                </button>

                {isExpanded ? (
                  <div className="border-t border-zinc-200/80 px-4 pb-4 pt-3.5 sm:px-5 dark:border-zinc-800 space-y-5">
                    {sections.map((sec) => {
                      const secVisibleGroups = sec.groups
                        .map((group) => ({
                          group,
                          visibleSubtopics:
                            group.subtopics.filter(matchesFilter),
                        }))
                        .filter((fg) => fg.visibleSubtopics.length > 0);
                      if (secVisibleGroups.length === 0) return null;
                      return renderSectionGroups(
                        sec,
                        secVisibleGroups,
                        statuses,
                        onToggleSubtopic,
                        onBatchStatusChange,
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          },
        )}
      </div>

      {fdeSection && fdeStats && fdeVisibleCount > 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/70 dark:border-zinc-700 dark:bg-zinc-900/40">
          <button
            type="button"
            onClick={() => onTogglePhase(FDE_CONTINUOUS_SECTION_ID)}
            aria-expanded={isFdeExpanded}
            className="flex w-full flex-col gap-3 p-4 text-left sm:flex-row sm:items-center sm:justify-between sm:px-5 cursor-pointer"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-zinc-200 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  Continuous Track
                </span>
                <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Section 12: {fdeSection.title}
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                Practice alongside every phase: scoping, READMEs, live demos,
                and real customer system integrations.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400 tabular-nums">
                {fdeStats.completed}/{fdeStats.total}
              </span>
              <span className="text-zinc-400">
                {isFdeExpanded ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </span>
            </div>
          </button>

          {isFdeExpanded ? (
            <div className="border-t border-zinc-200/80 px-4 pb-4 pt-3 sm:px-5 dark:border-zinc-800 space-y-2.5">
              {fdeVisibleGroups.map(({ group, visibleSubtopics }) => (
                <TopicGroupCard
                  key={group.id}
                  group={group}
                  visibleSubtopics={visibleSubtopics}
                  statuses={statuses}
                  onToggleSubtopic={onToggleSubtopic}
                  onBatchStatusChange={onBatchStatusChange}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
