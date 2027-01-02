import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createSupabaseAdminClient: vi.fn(),
  from: vi.fn(),
  sanitizeStudentLessonContent: vi.fn(),
  calls: [] as Array<{ table: string; calls: Array<[string, ...unknown[]]> }>,
  topicReads: 0,
  released: true,
  releaseSource: "meeting" as "meeting" | "admin_release",
  moduleActive: true,
  moduleId: 29,
}));

vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));
vi.mock("@/lib/lesson-engine/sanitize", () => ({
  sanitizeStudentLessonContent: mocks.sanitizeStudentLessonContent,
}));
vi.mock("@/lib/lesson-engine/report-validation", () => ({
  isCompleteTutorReport: vi.fn(() => true),
}));
vi.mock("@/lib/lesson-engine/storage", () => ({
  isOperationalLessonEngineEnabled: () => false,
}));

import { getReleasedTopicWorkspace } from "./student";

const lessonTopic = {
  id: 101,
  module_id: 29,
  title: "Gerak dan Animasi",
  description: "Belajar animasi",
  order_index: 1,
  engine_topic_id: "scratch-101",
  lesson_content: { learningPath: [] },
};

function query(table: string) {
  const record = { table, calls: [] as Array<[string, ...unknown[]]> };
  mocks.calls.push(record);
  const builder: Record<string, unknown> = {};
  for (const method of ["select", "eq", "not", "in", "like", "or", "order", "limit"]) {
    builder[method] = (...args: unknown[]) => {
      record.calls.push([method, ...args]);
      return builder;
    };
  }

  let data: unknown = [];
  if (table === "topics") {
    mocks.topicReads += 1;
    data = mocks.topicReads === 1
      ? { id: 101, module_id: mocks.moduleId, status: "published", published_at: "2026-12-01T00:00:00Z" }
      : mocks.topicReads === 2 ? [{ id: 101 }] : { ...lessonTopic, module_id: mocks.moduleId };
  } else if (table === "student_modules") {
    data = { id: "assignment-1" };
  } else if (table === "modules") {
    data = { id: mocks.moduleId, title: mocks.moduleId === 11 ? "Begin to Scratch" : "Scratch Beginner — 16 Topik", is_active: mocks.moduleActive };
  } else if (table === "stage3_test_topic_release_events") {
    data = mocks.released
      ? [{ topic_id: 101, release_source: mocks.releaseSource, source_ref: mocks.releaseSource === "admin_release" ? "admin:student-a:101" : "tutor:meeting-1" }]
      : [];
  } else if (table === "stage3_test_student_topic_submissions") {
    data = null;
  }

  const response = { data, error: null };
  builder.maybeSingle = () => Promise.resolve(response);
  builder.then = (resolve: (value: typeof response) => unknown, reject?: (reason: unknown) => unknown) =>
    Promise.resolve(response).then(resolve, reject);
  return builder;
}

describe("getReleasedTopicWorkspace", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.calls.length = 0;
    mocks.topicReads = 0;
    mocks.released = true;
    mocks.releaseSource = "meeting";
    mocks.moduleActive = true;
    mocks.moduleId = 29;
    mocks.sanitizeStudentLessonContent.mockReturnValue({ learningPath: [] });
    mocks.createSupabaseAdminClient.mockReturnValue({ from: mocks.from });
    mocks.from.mockImplementation((table: string) => query(table));
  });

  it("loads a released topic using only the authenticated student's progress and project history", async () => {
    const workspace = await getReleasedTopicWorkspace("student-a", 101);

    expect(workspace).toMatchObject({
      topic: { id: 101, title: "Gerak dan Animasi" },
      content: { learningPath: [] },
    });
    for (const table of [
      "stage3_test_student_topic_stage_progress",
      "stage3_test_student_topic_submissions",
      "stage4_test_project_submissions",
      "stage4_test_project_reviews",
    ]) {
      const tableQueries = mocks.calls.filter((entry) => entry.table === table);
      expect(tableQueries.length).toBeGreaterThan(0);
      expect(tableQueries.every((entry) => entry.calls.some((call) =>
        call[0] === "eq" && call[1] === "student_id" && call[2] === "student-a"
      ))).toBe(true);
      if (table === "stage3_test_student_topic_stage_progress") {
        // The sequential gate reads scoped progress in bulk, then the workspace
        // loads the selected topic's detailed stage rows.
        expect(tableQueries.some((entry) => entry.calls.some((call) =>
          call[0] === "in" && call[1] === "topic_id" && Array.isArray(call[2]) && call[2].includes(101)
        ))).toBe(true);
      }
      expect(tableQueries.some((entry) => entry.calls.some((call) =>
        call[0] === "eq" && call[1] === "topic_id" && call[2] === 101
      ))).toBe(true);
    }
    expect(mocks.calls.find((entry) => entry.table === "topics")?.calls).toContainEqual([
      "eq", "id", 101,
    ]);
    expect(mocks.calls.find((entry) => entry.table === "student_modules")?.calls).toContainEqual([
      "eq", "module_id", 29,
    ]);
    expect(mocks.calls.find((entry) => entry.table === "modules")?.calls).toContainEqual([
      "eq", "id", 29,
    ]);
  });

  it("allows direct workspace access after an Admin manual topic release", async () => {
    mocks.releaseSource = "admin_release";

    await expect(getReleasedTopicWorkspace("student-a", 101)).resolves.toMatchObject({
      topic: { id: 101, title: "Gerak dan Animasi" },
    });
  });


  it("allows the same released topic to be reopened repeatedly without changing saved progress", async () => {
    const firstVisit = await getReleasedTopicWorkspace("student-a", 101);
    mocks.topicReads = 0;
    const secondVisit = await getReleasedTopicWorkspace("student-a", 101);

    expect(firstVisit?.topic).toEqual(secondVisit?.topic);
    expect(firstVisit?.stages).toEqual(secondVisit?.stages);
    expect(firstVisit?.submission).toEqual(secondVisit?.submission);
    expect(mocks.calls.filter((entry) => entry.table === "stage3_test_student_topic_stage_progress")).toHaveLength(4);
  });

  it("opens the first published topic automatically without a Tutor release", async () => {
    mocks.released = false;

    await expect(getReleasedTopicWorkspace("student-a", 101)).resolves.toMatchObject({
      topic: { id: 101, title: "Gerak dan Animasi" },
    });
    expect(mocks.calls.some((entry) => entry.table === "stage3_test_student_topic_stage_progress")).toBe(true);
  });

  it("blocks direct workspace access while the module is inactive", async () => {
    mocks.moduleActive = false;

    await expect(getReleasedTopicWorkspace("student-a", 101)).resolves.toBeNull();

    expect(mocks.calls.some((entry) => entry.table === "stage3_test_student_topic_stage_progress")).toBe(false);
  });

  it("rejects malformed topic identifiers before any database access", async () => {
    await expect(getReleasedTopicWorkspace("student-a", 0)).resolves.toBeNull();
    await expect(getReleasedTopicWorkspace("student-a", 1.5)).resolves.toBeNull();
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });
});
