import { describe, expect, it } from "vitest";
import {
  clearScheduleDraft,
  readScheduleDraft,
  scheduleDraftStorageKey,
  writeScheduleDraft,
  type ScheduleDraft,
} from "./schedule-draft";

function memoryStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value); },
    removeItem: (key: string) => { values.delete(key); },
  };
}

const draft: ScheduleDraft = {
  title: "Sarah Coding Class",
  date: "2027-01-01",
  time: "18:30",
  duration: "60",
  tutorId: "tutor-id",
  studentIds: ["student-id"],
  topicId: "",
  linkUrl: "",
  seriesCount: "1",
};

describe("Admin schedule draft storage", () => {
  it("restores an edit draft after a failed session refresh", () => {
    const storage = memoryStorage();
    const key = scheduleDraftStorageKey("2027-01", "edit-189");

    writeScheduleDraft(storage, key, draft);
    expect(readScheduleDraft(storage, key)).toEqual(draft);
  });

  it("keeps drafts isolated by month and edit target", () => {
    expect(scheduleDraftStorageKey("2027-01", "edit-189"))
      .not.toBe(scheduleDraftStorageKey("2027-01", "edit-190"));
    expect(scheduleDraftStorageKey("2027-01", "edit-189"))
      .not.toBe(scheduleDraftStorageKey("2027-02", "edit-189"));
  });

  it("clears a draft only when the caller confirms success or cancellation", () => {
    const storage = memoryStorage();
    const key = scheduleDraftStorageKey("2027-01", "edit-189");
    writeScheduleDraft(storage, key, draft);
    expect(readScheduleDraft(storage, key)).toEqual(draft);

    clearScheduleDraft(storage, key);
    expect(readScheduleDraft(storage, key)).toBeNull();
  });

  it("ignores malformed or incompatible stored values", () => {
    const storage = memoryStorage();
    storage.setItem("broken", "{not-json");
    expect(readScheduleDraft(storage, "broken")).toBeNull();
    storage.setItem("wrong-shape", JSON.stringify({ title: "partial" }));
    expect(readScheduleDraft(storage, "wrong-shape")).toBeNull();
  });
});
