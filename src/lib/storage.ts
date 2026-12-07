import {
  ALL_SUBTOPICS,
  type Priority,
  type SubtopicItem,
  type TopicStatus,
} from "@/data/curriculum";
import { ALL_DSA_PROBLEMS } from "@/data/dsa";
import { VIDEO_RESOURCES } from "@/data/resources";

export const STORAGE_KEY = "ai-engineer-tracker:v2";
const STORAGE_CHANGE_EVENT = "ai-engineer-tracker:change";

export interface TrackerState {
  version: 2;
  statuses: Record<string, TopicStatus>;
  watchedResources: Record<string, boolean>;
  dsaStatuses: Record<string, boolean>;
  soundEnabled: boolean;
}

export const EMPTY_TRACKER_STATE: TrackerState = {
  version: 2,
  statuses: {},
  watchedResources: {},
  dsaStatuses: {},
  soundEnabled: true,
};

const VALID_SUBTOPIC_IDS = new Set<string>(ALL_SUBTOPICS.map((t) => t.id));
const VALID_RESOURCE_IDS = new Set<string>(VIDEO_RESOURCES.map((r) => r.id));
const VALID_DSA_IDS = new Set<string>(ALL_DSA_PROBLEMS.map((p) => p.id));

function sanitizeBooleanMap(
  input: unknown,
  validIds: Set<string>,
): Record<string, boolean> {
  const result: Record<string, boolean> = {};
  if (input && typeof input === "object") {
    for (const [key, val] of Object.entries(input as Record<string, unknown>)) {
      if (validIds.has(key) && val === true) {
        result[key] = true;
      }
    }
  }
  return result;
}

let cachedRaw: string | null = null;
let cachedSnapshot: TrackerState = EMPTY_TRACKER_STATE;

export function getTrackerServerSnapshot(): TrackerState {
  return EMPTY_TRACKER_STATE;
}

export function getTrackerSnapshot(): TrackerState {
  if (typeof window === "undefined") {
    return EMPTY_TRACKER_STATE;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedSnapshot;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = EMPTY_TRACKER_STATE;
      return cachedSnapshot;
    }
    const parsed: unknown = JSON.parse(raw);
    cachedSnapshot = sanitizeTrackerState(parsed);
    return cachedSnapshot;
  } catch {
    return EMPTY_TRACKER_STATE;
  }
}

export function subscribeTrackerStore(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const handleStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) {
      onStoreChange();
    }
  };
  const handleCustom = () => {
    onStoreChange();
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(STORAGE_CHANGE_EVENT, handleCustom);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(STORAGE_CHANGE_EVENT, handleCustom);
  };
}

export function updateTrackerState(
  updater: (prev: TrackerState) => TrackerState,
): void {
  const prev = getTrackerSnapshot();
  const next = updater(prev);
  saveTrackerState(next);
}

export function saveTrackerState(state: TrackerState): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(state);
    cachedRaw = raw;
    cachedSnapshot = state;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function sanitizeTrackerState(input: unknown): TrackerState {
  if (!input || typeof input !== "object") {
    return EMPTY_TRACKER_STATE;
  }
  const obj = input as Record<string, unknown>;
  const statuses: Record<string, TopicStatus> = {};

  if (obj.statuses && typeof obj.statuses === "object") {
    for (const [key, val] of Object.entries(
      obj.statuses as Record<string, unknown>,
    )) {
      if (VALID_SUBTOPIC_IDS.has(key) && val === "done") {
        statuses[key] = "done";
      }
    }
  }

  const watchedResources = sanitizeBooleanMap(
    obj.watchedResources,
    VALID_RESOURCE_IDS,
  );
  const dsaStatuses = sanitizeBooleanMap(obj.dsaStatuses, VALID_DSA_IDS);

  const soundEnabled =
    typeof obj.soundEnabled === "boolean" ? obj.soundEnabled : true;

  return {
    version: 2,
    statuses,
    watchedResources,
    dsaStatuses,
    soundEnabled,
  };
}

export interface ProgressStats {
  total: number;
  completed: number;
  remaining: number;
  percentCompleted: number;
  byPriority: Record<Priority, { total: number; completed: number }>;
}

export function computeProgressStats(
  subtopics: readonly SubtopicItem[],
  statuses: Record<string, TopicStatus>,
): ProgressStats {
  let completed = 0;

  const byPriority: ProgressStats["byPriority"] = {
    must: { total: 0, completed: 0 },
    often: { total: 0, completed: 0 },
    bonus: { total: 0, completed: 0 },
  };

  for (const item of subtopics) {
    const isDone = statuses[item.id] === "done";
    const bucket = byPriority[item.priority];
    bucket.total += 1;

    if (isDone) {
      completed += 1;
      bucket.completed += 1;
    }
  }

  const total = subtopics.length;
  const remaining = total - completed;
  const percentCompleted =
    total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    total,
    completed,
    remaining,
    percentCompleted,
    byPriority,
  };
}
