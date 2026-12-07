"use client";

import { memo, useMemo, useState } from "react";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  ExternalLink,
  FileText,
  Play,
  Sparkles,
} from "lucide-react";
import {
  ALL_DSA_PROBLEMS,
  DSA_COURSE_URL,
  DSA_SECTIONS,
  type DsaProblem,
} from "@/data/dsa";

export type DsaStatusFilter = "all" | "todo" | "done";

interface DsaViewProps {
  dsaStatuses: Record<string, boolean>;
  expandedSections: Record<string, boolean>;
  searchQuery: string;
  sectionFilter: string;
  statusFilter: DsaStatusFilter;
  onToggleSection: (sectionId: string) => void;
  onToggleProblem: (
    problemId: string,
    nextDone: boolean,
    origin?: { x: number; y: number },
  ) => void;
  onClearFilters: () => void;
}

function getPracticeBadgeLabel(problem: DsaProblem): string {
  const url = problem.practiceUrl ?? "";
  if (url.includes("leetcode.com")) return "LeetCode";
  if (url.includes("geeksforgeeks.org")) return "GFG";
  if (url.includes("naukri.com")) return "Code360";
  return "Practice";
}

interface DsaProblemRowProps {
  problem: DsaProblem;
  isDone: boolean;
  onToggleProblem: DsaViewProps["onToggleProblem"];
}

const DsaProblemRow = memo(function DsaProblemRow({
  problem,
  isDone,
  onToggleProblem,
}: DsaProblemRowProps) {
  const [justCompleted, setJustCompleted] = useState(false);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextDone = !isDone;
    const rect = e.currentTarget.getBoundingClientRect();
    const origin = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };

    if (nextDone) {
      setJustCompleted(true);
      window.setTimeout(() => setJustCompleted(false), 600);
    } else {
      setJustCompleted(false);
    }

    onToggleProblem(problem.id, nextDone, origin);
  };

  return (
    <div
      className={`group flex flex-col gap-2 rounded-xl border px-3.5 py-2.5 transition-all duration-200 sm:flex-row sm:items-center sm:justify-between sm:gap-3 ${
        isDone
          ? "border-emerald-500/25 bg-emerald-500/[0.04] dark:border-emerald-500/20 dark:bg-emerald-500/[0.06]"
          : "border-zinc-200/80 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700"
      } ${justCompleted ? "animate-row-flash" : ""}`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          type="button"
          onClick={handleToggle}
          aria-label={`Mark "${problem.title}" as ${isDone ? "pending" : "done"}`}
          aria-pressed={isDone}
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors cursor-pointer ${
            isDone
              ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500"
              : "border-zinc-300 bg-white hover:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-950 dark:hover:border-zinc-500"
          } ${justCompleted ? "animate-check-pop" : ""}`}
        >
          {isDone ? <Check className="h-3 w-3 stroke-[2.75]" /> : null}
        </button>

        <span className="font-mono text-[11px] font-semibold text-zinc-400 dark:text-zinc-500 tabular-nums shrink-0">
          {String(problem.order).padStart(3, "0")}
        </span>

        <span
          className={`text-sm leading-snug ${
            isDone
              ? "text-zinc-500 line-through decoration-zinc-400/70 dark:text-zinc-400"
              : "font-medium text-zinc-800 dark:text-zinc-100"
          }`}
        >
          {problem.title}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 pl-8 sm:pl-0 shrink-0">
        {problem.practiceUrl ? (
          <a
            href={problem.practiceUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={problem.practiceLabel ?? "Open problem"}
            className="inline-flex items-center gap-1 rounded-lg border border-amber-500/25 bg-amber-500/10 px-2 py-1 text-[11px] font-medium text-amber-800 transition-colors hover:bg-amber-500/20 dark:border-amber-500/30 dark:text-amber-300"
          >
            <span>{getPracticeBadgeLabel(problem)}</span>
            <ExternalLink className="h-2.5 w-2.5 opacity-75" />
          </a>
        ) : problem.practiceLabel ? (
          <span className="rounded-lg border border-zinc-200 bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
            Theory
          </span>
        ) : null}

        {problem.youtubeUrl ? (
          <a
            href={problem.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-rose-500/25 bg-rose-500/10 px-2 py-1 text-[11px] font-medium text-rose-700 transition-colors hover:bg-rose-500/20 dark:border-rose-500/30 dark:text-rose-300"
          >
            <Play className="h-2.5 w-2.5 fill-current" />
            <span>Video</span>
          </a>
        ) : problem.youtubeNote ? (
          <span className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            {problem.youtubeNote}
          </span>
        ) : null}

        {problem.articleUrl ? (
          <a
            href={problem.articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={problem.articleTitle ?? "Read article"}
            className="inline-flex items-center gap-1 rounded-lg border border-indigo-500/25 bg-indigo-500/10 px-2 py-1 text-[11px] font-medium text-indigo-700 transition-colors hover:bg-indigo-500/20 dark:border-indigo-500/30 dark:text-indigo-300"
          >
            <FileText className="h-2.5 w-2.5" />
            <span>Article</span>
          </a>
        ) : null}
      </div>
    </div>
  );
});

export function DsaView({
  dsaStatuses,
  expandedSections,
  searchQuery,
  sectionFilter,
  statusFilter,
  onToggleSection,
  onToggleProblem,
  onClearFilters,
}: DsaViewProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const totalCount = ALL_DSA_PROBLEMS.length;
  const solvedCount = useMemo(
    () => ALL_DSA_PROBLEMS.filter((p) => Boolean(dsaStatuses[p.id])).length,
    [dsaStatuses],
  );
  const solvedPercent =
    totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  const hasActiveFilters =
    sectionFilter !== "all" ||
    statusFilter !== "all" ||
    normalizedQuery.length > 0;

  const sectionData = useMemo(() => {
    return DSA_SECTIONS.filter(
      (sec) => sectionFilter === "all" || sec.id === sectionFilter,
    ).map((section) => {
      const allSecProblems = section.subsections.flatMap((s) => s.problems);
      const secSolved = allSecProblems.filter((p) =>
        Boolean(dsaStatuses[p.id]),
      ).length;
      const secTotal = allSecProblems.length;
      const isComplete = secTotal > 0 && secSolved === secTotal;

      const visibleSubsections = section.subsections
        .map((sub) => {
          const visibleProblems = sub.problems.filter((p) => {
            const isDone = Boolean(dsaStatuses[p.id]);
            if (statusFilter === "done" && !isDone) return false;
            if (statusFilter === "todo" && isDone) return false;
            if (normalizedQuery) {
              const haystack = `${section.title} ${sub.title} ${p.title} ${
                p.practiceLabel ?? ""
              }`.toLowerCase();
              if (!haystack.includes(normalizedQuery)) return false;
            }
            return true;
          });
          return { sub, visibleProblems };
        })
        .filter((item) => item.visibleProblems.length > 0);

      const visibleCount = visibleSubsections.reduce(
        (acc, item) => acc + item.visibleProblems.length,
        0,
      );

      return {
        section,
        visibleSubsections,
        visibleCount,
        secSolved,
        secTotal,
        isComplete,
      };
    });
  }, [sectionFilter, statusFilter, normalizedQuery, dsaStatuses]);

  const firstIncompleteSectionId = useMemo(() => {
    const found = sectionData.find((item) => !item.isComplete);
    return found ? found.section.id : null;
  }, [sectionData]);

  const totalVisible = useMemo(
    () => sectionData.reduce((acc, s) => acc + s.visibleCount, 0),
    [sectionData],
  );

  return (
    <div className="space-y-4">
      {/* Banner */}
      <div className="flex flex-col gap-3 rounded-2xl border border-indigo-500/25 bg-indigo-500/[0.06] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-indigo-500/30 dark:bg-indigo-500/10">
        <div className="flex items-start gap-3">
          <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                DSA Mastery Sheet ({DSA_SECTIONS.length} Sections · {totalCount}{" "}
                Problems)
              </h2>
              <a
                href={DSA_COURSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-indigo-500/30 bg-white/80 px-2 py-0.5 text-[11px] font-medium text-indigo-700 hover:bg-white dark:bg-zinc-900/80 dark:text-indigo-300 dark:hover:bg-zinc-900"
              >
                <span>Course Link</span>
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            </div>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              Practice LeetCode, GeeksforGeeks &amp; Code360 problems with video
              walkthroughs and written guides.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 pl-8 sm:pl-0 shrink-0">
          <div className="w-28">
            <div className="mb-1 flex items-center justify-between font-mono text-[11px] text-zinc-600 dark:text-zinc-300 tabular-nums">
              <span>
                {solvedCount}/{totalCount}
              </span>
              <span>{solvedPercent}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${solvedPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {totalVisible === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white py-14 text-center dark:border-zinc-700 dark:bg-zinc-900/40">
          <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
            No DSA problems match your current filters.
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Try clearing your search query or switching section/status filters.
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
        <div className="space-y-3">
          {sectionData.map(
            ({
              section,
              visibleSubsections,
              visibleCount,
              secSolved,
              secTotal,
              isComplete,
            }) => {
              if (visibleCount === 0) return null;

              const isCurrent = section.id === firstIncompleteSectionId;
              const isExpanded =
                hasActiveFilters || Boolean(expandedSections[section.id]);
              const pct =
                secTotal > 0 ? Math.round((secSolved / secTotal) * 100) : 0;

              return (
                <div
                  key={section.id}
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
                    onClick={() => onToggleSection(section.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full flex-col gap-3 p-4 text-left sm:flex-row sm:items-center sm:justify-between sm:px-5 cursor-pointer"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-3.5">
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
                          section.number
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {section.title}
                          </span>
                          {isCurrent ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/15 px-2 py-0.5 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                              <Sparkles className="h-3 w-3" />
                              Up Next
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                          {section.subsections.length}{" "}
                          {section.subsections.length === 1
                            ? "topic"
                            : "topics"}{" "}
                          · {secTotal} problems
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pl-11 sm:pl-0 shrink-0">
                      <div className="w-28">
                        <div className="mb-1 flex items-center justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                          <span>
                            {secSolved}/{secTotal}
                          </span>
                          <span>{pct}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isComplete
                                ? "bg-emerald-500"
                                : isCurrent
                                  ? "bg-indigo-500"
                                  : "bg-zinc-500"
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>

                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 text-zinc-400" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-zinc-400" />
                      )}
                    </div>
                  </button>

                  {isExpanded ? (
                    <div className="space-y-5 border-t border-zinc-200/70 px-4 py-4 sm:px-5 dark:border-zinc-800/80">
                      {visibleSubsections.map(({ sub, visibleProblems }) => (
                        <div key={sub.id} className="space-y-2.5">
                          <h4 className="px-0.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                            {sub.title}
                          </h4>
                          <div className="space-y-2">
                            {visibleProblems.map((problem) => (
                              <DsaProblemRow
                                key={problem.id}
                                problem={problem}
                                isDone={Boolean(dsaStatuses[problem.id])}
                                onToggleProblem={onToggleProblem}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            },
          )}
        </div>
      )}
    </div>
  );
}
