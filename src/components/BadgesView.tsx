"use client";

import { useMemo, useState } from "react";
import {
  Award,
  CheckCircle2,
  Code2,
  Crown,
  Database,
  Flame,
  Lock,
  Medal,
  PlayCircle,
  Sparkles,
  Target,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import type {
  BadgeCategory,
  BadgeProgress,
  BadgeTier,
} from "@/data/badges";

interface BadgesViewProps {
  badges: BadgeProgress[];
  onClose?: () => void;
}

type CategoryFilter = "all" | BadgeCategory;

const CATEGORY_LABELS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "milestone", label: "Milestones" },
  { id: "dsa", label: "DSA" },
  { id: "sql", label: "SQL 50" },
  { id: "resources", label: "AI Resources" },
];

const TIER_STYLES: Record<
  BadgeTier,
  {
    border: string;
    bg: string;
    iconBg: string;
    pill: string;
    bar: string;
    label: string;
  }
> = {
  bronze: {
    border: "border-amber-600/35 dark:border-amber-500/35",
    bg: "bg-amber-500/[0.04] dark:bg-amber-500/[0.06]",
    iconBg: "bg-amber-600 text-white dark:bg-amber-500",
    pill: "border-amber-500/30 bg-amber-500/15 text-amber-800 dark:text-amber-300",
    bar: "bg-amber-500",
    label: "Bronze",
  },
  silver: {
    border: "border-slate-400/45 dark:border-slate-400/35",
    bg: "bg-slate-500/[0.04] dark:bg-slate-400/[0.06]",
    iconBg: "bg-slate-600 text-white dark:bg-slate-500",
    pill: "border-slate-400/35 bg-slate-500/15 text-slate-700 dark:text-slate-200",
    bar: "bg-slate-500",
    label: "Silver",
  },
  gold: {
    border: "border-yellow-500/45 dark:border-yellow-400/35",
    bg: "bg-yellow-500/[0.05] dark:bg-yellow-400/[0.07]",
    iconBg: "bg-yellow-500 text-zinc-950 dark:bg-yellow-400",
    pill: "border-yellow-500/35 bg-yellow-500/15 text-yellow-800 dark:text-yellow-300",
    bar: "bg-yellow-500",
    label: "Gold",
  },
  emerald: {
    border: "border-emerald-500/45 dark:border-emerald-400/35",
    bg: "bg-emerald-500/[0.05] dark:bg-emerald-500/[0.08]",
    iconBg: "bg-emerald-600 text-white dark:bg-emerald-500",
    pill: "border-emerald-500/35 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300",
    bar: "bg-emerald-500",
    label: "Master",
  },
};

function renderBadgeIcon(id: string) {
  switch (id) {
    case "badge-first-spark":
      return <Zap className="h-5 w-5" />;
    case "badge-dual-track":
      return <Flame className="h-5 w-5" />;
    case "badge-ten-strong":
      return <Target className="h-5 w-5" />;
    case "badge-dsa-first":
      return <Code2 className="h-5 w-5" />;
    case "badge-dsa-25":
      return <Sparkles className="h-5 w-5" />;
    case "badge-dsa-50":
      return <Medal className="h-5 w-5" />;
    case "badge-dsa-100":
      return <Award className="h-5 w-5" />;
    case "badge-dsa-150":
      return <Trophy className="h-5 w-5" />;
    case "badge-dsa-all":
      return <Crown className="h-5 w-5" />;
    case "badge-sql-first":
    case "badge-sql-25":
    case "badge-sql-50":
      return <Database className="h-5 w-5" />;
    case "badge-res-5":
    case "badge-res-half":
    case "badge-res-all":
      return <PlayCircle className="h-5 w-5" />;
    default:
      return <Award className="h-5 w-5" />;
  }
}

export function BadgesView({ badges, onClose }: BadgesViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");

  const unlockedCount = useMemo(
    () => badges.filter((b) => b.unlocked).length,
    [badges],
  );
  const totalCount = badges.length;
  const pct =
    totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0;

  const visibleBadges = useMemo(() => {
    const filtered =
      categoryFilter === "all"
        ? badges
        : badges.filter((b) => b.category === categoryFilter);
    return [...filtered].sort((a, b) => Number(b.unlocked) - Number(a.unlocked));
  }, [badges, categoryFilter]);

  return (
    <div className="space-y-4">
      {/* Banner */}
      <div className="flex flex-col gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-amber-500/30 dark:bg-amber-500/10">
        <div className="flex items-start gap-3">
          <Trophy className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Achievement Badges ({unlockedCount}/{totalCount} unlocked)
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Unlock badges automatically as you solve DSA problems and finish
              AI Resource videos.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 pl-8 sm:pl-0 shrink-0">
          <div className="w-28">
            <div className="mb-1 flex items-center justify-between font-mono text-[11px] text-zinc-600 dark:text-zinc-300 tabular-nums">
              <span>
                {unlockedCount}/{totalCount}
              </span>
              <span>{pct}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-amber-500 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close badges"
              className="rounded-lg border border-zinc-200 bg-white p-1.5 text-zinc-500 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {CATEGORY_LABELS.map((cat) => {
          const active = categoryFilter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Badge Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visibleBadges.map((badge) => {
          const tier = TIER_STYLES[badge.tier];
          const progressPct =
            badge.target > 0
              ? Math.min(100, Math.round((badge.current / badge.target) * 100))
              : 0;

          return (
            <div
              key={badge.id}
              className={`flex flex-col justify-between rounded-2xl border p-4 transition-all ${
                badge.unlocked
                  ? `${tier.border} ${tier.bg} shadow-xs`
                  : "border-zinc-200/80 bg-white/70 opacity-85 dark:border-zinc-800 dark:bg-zinc-900/40"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      badge.unlocked
                        ? tier.iconBg
                        : "bg-zinc-100 text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500"
                    }`}
                  >
                    {badge.unlocked ? (
                      renderBadgeIcon(badge.id)
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                        badge.unlocked
                          ? tier.pill
                          : "border-zinc-200 bg-zinc-100 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
                      }`}
                    >
                      {tier.label}
                    </span>
                    {badge.unlocked ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    ) : null}
                  </div>
                </div>

                <h3 className="mt-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {badge.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {badge.description}
                </p>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                  <span>{badge.unlocked ? "Unlocked" : "Progress"}</span>
                  <span>
                    {badge.current}/{badge.target} ({progressPct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      badge.unlocked ? tier.bar : "bg-zinc-400 dark:bg-zinc-600"
                    }`}
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
