export type ScheduleDraft = {
  title: string;
  date: string;
  time: string;
  duration: string;
  tutorId: string;
  studentIds: string[];
  moduleId?: string;
  topicId: string;
  linkUrl: string;
  seriesCount: string;
  autoEnrollModule?: boolean;
};

type DraftStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function scheduleDraftStorageKey(month: string, scope: string): string {
  return "b2b:admin:schedule:draft:v1:" + month + ":" + scope;
}

function isScheduleDraft(value: unknown): value is ScheduleDraft {
  if (!value || typeof value !== "object") return false;
  const draft = value as Record<string, unknown>;
  return typeof draft.title === "string"
    && typeof draft.date === "string"
    && typeof draft.time === "string"
    && typeof draft.duration === "string"
    && typeof draft.tutorId === "string"
    && Array.isArray(draft.studentIds)
    && draft.studentIds.every((id) => typeof id === "string")
    && (draft.moduleId === undefined || typeof draft.moduleId === "string")
    && typeof draft.topicId === "string"
    && typeof draft.linkUrl === "string"
    && typeof draft.seriesCount === "string"
    && (draft.autoEnrollModule === undefined || typeof draft.autoEnrollModule === "boolean");
}

export function readScheduleDraft(storage: DraftStorage | undefined, key: string): ScheduleDraft | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(key);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isScheduleDraft(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function writeScheduleDraft(storage: DraftStorage | undefined, key: string, draft: ScheduleDraft): void {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(draft));
  } catch {
    // Storage may be unavailable (for example, a restricted browser context).
  }
}

export function clearScheduleDraft(storage: DraftStorage | undefined, key: string): void {
  if (!storage) return;
  try {
    storage.removeItem(key);
  } catch {
    // Keep the form usable even when storage cleanup is unavailable.
  }
}
