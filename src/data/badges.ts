import { ALL_DSA_PROBLEMS } from "./dsa";
import { VIDEO_RESOURCES } from "./resources";
import { ALL_SQL_PROBLEMS } from "./sql50";
import type { TrackerState } from "@/lib/storage";

export type BadgeCategory = "milestone" | "dsa" | "sql" | "resources";
export type BadgeTier = "bronze" | "silver" | "gold" | "emerald";

export interface BadgeProgress {
  id: string;
  title: string;
  description: string;
  category: BadgeCategory;
  tier: BadgeTier;
  current: number;
  target: number;
  unlocked: boolean;
}

export function computeBadges(state: TrackerState): BadgeProgress[] {
  const dsaTotal = ALL_DSA_PROBLEMS.length;
  const dsaDone = ALL_DSA_PROBLEMS.filter((p) =>
    Boolean(state.dsaStatuses[p.id]),
  ).length;

  const sqlTotal = ALL_SQL_PROBLEMS.length;
  const sqlDone = ALL_SQL_PROBLEMS.filter((p) =>
    Boolean(state.sqlStatuses[p.id]),
  ).length;

  const resTotal = VIDEO_RESOURCES.length;
  const resDone = VIDEO_RESOURCES.filter((r) =>
    Boolean(state.watchedResources[r.id]),
  ).length;

  const tracksStarted =
    (dsaDone > 0 ? 1 : 0) + (sqlDone > 0 ? 1 : 0) + (resDone > 0 ? 1 : 0);
  const totalCompleted = dsaDone + sqlDone + resDone;

  const raw: Omit<BadgeProgress, "unlocked">[] = [
    {
      id: "badge-first-spark",
      title: "First Spark",
      description:
        "Complete your very first DSA problem, SQL 50 problem, or AI Resource video.",
      category: "milestone",
      tier: "bronze",
      current: Math.min(totalCompleted, 1),
      target: 1,
    },
    {
      id: "badge-triple-threat",
      title: "Triple Threat",
      description:
        "Make progress across all 3 tracks: DSA, SQL 50 & AI Resources.",
      category: "milestone",
      tier: "silver",
      current: tracksStarted,
      target: 3,
    },
    {
      id: "badge-ten-strong",
      title: "Momentum 10",
      description:
        "Complete 10 total items across DSA, SQL 50, and AI Resources.",
      category: "milestone",
      tier: "gold",
      current: Math.min(totalCompleted, 10),
      target: 10,
    },
    {
      id: "badge-dsa-first",
      title: "Hello DSA",
      description: "Solve your first problem on the DSA sheet.",
      category: "dsa",
      tier: "bronze",
      current: Math.min(dsaDone, 1),
      target: 1,
    },
    {
      id: "badge-dsa-25",
      title: "Quarter Century",
      description: "Solve 25 DSA problems.",
      category: "dsa",
      tier: "silver",
      current: Math.min(dsaDone, 25),
      target: 25,
    },
    {
      id: "badge-dsa-50",
      title: "Half Century",
      description: "Solve 50 DSA problems.",
      category: "dsa",
      tier: "silver",
      current: Math.min(dsaDone, 50),
      target: 50,
    },
    {
      id: "badge-dsa-100",
      title: "Century Club",
      description: "Solve 100 DSA problems.",
      category: "dsa",
      tier: "gold",
      current: Math.min(dsaDone, 100),
      target: 100,
    },
    {
      id: "badge-dsa-150",
      title: "150 Club",
      description: "Solve 150 DSA problems with solid understanding.",
      category: "dsa",
      tier: "gold",
      current: Math.min(dsaDone, 150),
      target: 150,
    },
    {
      id: "badge-dsa-all",
      title: "DSA Grandmaster",
      description: `Solve all ${dsaTotal} problems on the DSA sheet.`,
      category: "dsa",
      tier: "emerald",
      current: dsaDone,
      target: dsaTotal,
    },
    {
      id: "badge-sql-first",
      title: "SQL Starter",
      description: "Solve your first problem in LeetCode Top SQL 50.",
      category: "sql",
      tier: "bronze",
      current: Math.min(sqlDone, 1),
      target: 1,
    },
    {
      id: "badge-sql-25",
      title: "Query Builder",
      description: "Solve 25 problems in LeetCode Top SQL 50.",
      category: "sql",
      tier: "silver",
      current: Math.min(sqlDone, 25),
      target: 25,
    },
    {
      id: "badge-sql-50",
      title: "SQL 50 Master",
      description: `Complete all ${sqlTotal} problems in LeetCode Top SQL 50.`,
      category: "sql",
      tier: "emerald",
      current: sqlDone,
      target: sqlTotal,
    },
    {
      id: "badge-res-5",
      title: "Focused Learner",
      description: "Watch 5 AI Resource videos.",
      category: "resources",
      tier: "bronze",
      current: Math.min(resDone, 5),
      target: 5,
    },
    {
      id: "badge-res-half",
      title: "Halfway There",
      description: "Watch 11 AI Resource videos.",
      category: "resources",
      tier: "silver",
      current: Math.min(resDone, 11),
      target: 11,
    },
    {
      id: "badge-res-all",
      title: "Playlist Complete",
      description: `Watch all ${resTotal} AI Resource videos.`,
      category: "resources",
      tier: "emerald",
      current: resDone,
      target: resTotal,
    },
  ];

  return raw.map((badge) => ({
    ...badge,
    unlocked: badge.target > 0 && badge.current >= badge.target,
  }));
}
