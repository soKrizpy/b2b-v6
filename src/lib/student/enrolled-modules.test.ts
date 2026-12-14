import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createSupabaseAdminClient: vi.fn(),
  from: vi.fn(),
  operational: vi.fn(),
  queries: [] as Array<{ table: string; calls: Array<[string, ...unknown[]]> }>,
}));

vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));
vi.mock("@/lib/lesson-engine/storage", () => ({
  isOperationalLessonEngineEnabled: mocks.operational,
}));

import { getActiveStudentModule, getStudentEnrolledModules } from "./enrolled-modules";

type Response = { data: unknown; error: unknown };

function query(table: string, response: Response) {
  const record = { table, calls: [] as Array<[string, ...unknown[]]> };
  mocks.queries.push(record);
  const builder: Record<string, unknown> = {};
  for (const method of ["select", "eq", "in", "not", "order", "like", "or", "limit"]) {
    builder[method] = (...args: unknown[]) => {
      record.calls.push([method, ...args]);
      return builder;
    };
  }
  builder.then = (resolve: (value: Response) => unknown, reject?: (reason: unknown) => unknown) =>
    Promise.resolve(response).then(resolve, reject);
  return builder;
}

const completeReport = {
  status: "submitted",
  evaluation: { participation: 4, problem_solving: 4, understanding: 5, creativity: 4, independence: 5 },
  tutor_note: "Kerja bagus",
};


describe("getActiveStudentModule", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.queries.length = 0;
    mocks.createSupabaseAdminClient.mockReturnValue({ from: mocks.from });
  });

  it("returns null without querying modules when no active enrollment exists", async () => {
    mocks.from.mockImplementation((table: string) => query(table, { data: [], error: null }));
    await expect(getActiveStudentModule("student-a")).resolves.toBeNull();
    expect(mocks.queries.map((entry) => entry.table)).toEqual(["student_modules"]);
    expect(mocks.queries[0].calls).toContainEqual(["eq", "student_id", "student-a"]);
    expect(mocks.queries[0].calls).toContainEqual(["eq", "status", "active"]);
  });

  it("selects the first active published module without loading topic progress", async () => {
    mocks.from.mockImplementation((table: string) => query(table, {
      data: table === "student_modules"
        ? [{ module_id: 11, status: "active" }, { module_id: 12, status: "paused" }]
        : [{ id: 11, title: "Begin to Scratch", is_active: true }],
      error: null,
    }));
    await expect(getActiveStudentModule("student-a")).resolves.toEqual({ id: "11", title: "Begin to Scratch" });
    expect(mocks.queries.map((entry) => entry.table)).toEqual(["student_modules", "modules"]);
    expect(mocks.queries[1].calls).toContainEqual(["in", "id", [11]]);
    expect(mocks.queries[1].calls).toContainEqual(["eq", "is_active", true]);
    expect(mocks.queries[1].calls).toContainEqual(["limit", 1]);
  });

  it("requires a student identity", async () => {
    await expect(getActiveStudentModule(" ")).rejects.toThrow("Student identity is required.");
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });
});

describe("getStudentEnrolledModules", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.queries.length = 0;
    mocks.operational.mockReturnValue(false);
    mocks.createSupabaseAdminClient.mockReturnValue({ from: mocks.from });
  });

  it("requires a student identity and does not query without one", async () => {
    await expect(getStudentEnrolledModules(" ")).rejects.toThrow("Student identity is required.");
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("returns an empty list without querying curriculum when the student has no module assignments", async () => {
    mocks.from.mockImplementation((table: string) => query(table, { data: [], error: null }));
    await expect(getStudentEnrolledModules("student-a")).resolves.toEqual([]);
    expect(mocks.queries.map((entry) => entry.table)).toEqual(["student_modules"]);
    expect(mocks.queries[0].calls).toContainEqual(["eq", "student_id", "student-a"]);
  });

  it("keeps each student's active and paused modules separate and derives topic progress from that student's records", async () => {
    const responses: Record<string, Response> = {
      student_modules: { data: [{ module_id: 11, status: "active" }, { module_id: 12, status: "paused" }], error: null },
      modules: { data: [{ id: 11, title: "Begin to Scratch", is_active: true }, { id: 12, title: "Python Dasar", is_active: true }], error: null },
      topics: { data: [
        { id: 101, module_id: 11, title: "Animasi", order_index: 1 },
        { id: 102, module_id: 11, title: "Variabel", order_index: 2 },
        { id: 201, module_id: 12, title: "Output", order_index: 1 },
      ], error: null },
      stage3_test_topic_release_events: { data: [
        { topic_id: 101, release_source: "meeting", source_ref: "tutor:meeting-1" },
        { topic_id: 102, release_source: "admin_release", source_ref: "admin:student-a:102" },
      ], error: null },
      stage3_test_student_topic_stage_progress: { data: [
        ...["brief", "materials", "practice", "check", "submission"].map((stage_key) => ({ topic_id: 101, stage_key, status: "completed" })),
      ], error: null },
      stage3_test_student_topic_submissions: { data: [{ topic_id: 101, status: "submitted" }], error: null },
      stage3_test_session_reports: { data: [{ topic_id: 101, ...completeReport }], error: null },
      stage3_test_topic_quiz_attempts: { data: [{ topic_id: 101 }, { topic_id: 101 }], error: null },
    };
    mocks.from.mockImplementation((table: string) => query(table, responses[table] ?? { data: [], error: null }));

    const result = await getStudentEnrolledModules("student-a");

    expect(result).toEqual([
      {
        id: "11", title: "Begin to Scratch", status: "active", completedCount: 1, totalTopics: 2, progressPercent: 50,
        topics: [
          { id: 101, title: "Animasi", orderIndex: 1, state: "completed" },
          { id: 102, title: "Variabel", orderIndex: 2, state: "available" },
        ],
      },
      {
        id: "12", title: "Python Dasar", status: "paused", completedCount: 0, totalTopics: 1, progressPercent: 0,
        topics: [{ id: 201, title: "Output", orderIndex: 1, state: "locked" }],
      },
    ]);
    expect(mocks.queries.find((entry) => entry.table === "student_modules")?.calls).toContainEqual(["eq", "student_id", "student-a"]);
    expect(mocks.queries.find((entry) => entry.table === "modules")?.calls).toContainEqual(["in", "id", [11, 12]]);
    expect(mocks.queries.find((entry) => entry.table === "topics")?.calls).toContainEqual(["in", "module_id", [11, 12]]);
    expect(mocks.queries.find((entry) => entry.table === "stage3_test_topic_release_events")?.calls).toContainEqual(["in", "release_source", ["meeting", "admin_release"]]);
  });

  it("locks paused module topics even if release events exist and requires submission before completed", async () => {
    const responses: Record<string, Response> = {
      student_modules: { data: [{ module_id: 11, status: "active" }, { module_id: 12, status: "paused" }], error: null },
      modules: { data: [{ id: 11, title: "Begin to Scratch", is_active: true }, { id: 12, title: "Python Dasar", is_active: true }], error: null },
      topics: { data: [
        { id: 101, module_id: 11, title: "Animasi", order_index: 1 },
        { id: 201, module_id: 12, title: "Output", order_index: 1 },
      ], error: null },
      stage3_test_topic_release_events: { data: [
        { topic_id: 101, release_source: "meeting", source_ref: "meeting:1" },
        { topic_id: 201, release_source: "meeting", source_ref: "tutor:2" },
      ], error: null },
      stage3_test_student_topic_stage_progress: { data: [
        ...["brief", "materials", "practice", "check", "submission"].map((stage_key) => ({ topic_id: 101, stage_key, status: "completed" })),
      ], error: null },
      stage3_test_student_topic_submissions: { data: [], error: null },
      stage3_test_session_reports: { data: [{ topic_id: 101, ...completeReport }], error: null },
      stage3_test_topic_quiz_attempts: { data: [{ topic_id: 101 }, { topic_id: 101 }], error: null },
    };
    mocks.from.mockImplementation((table: string) => query(table, responses[table] ?? { data: [], error: null }));

    const result = await getStudentEnrolledModules("student-a");
    expect(result).toEqual([
      {
        id: "11", title: "Begin to Scratch", status: "active", completedCount: 0, totalTopics: 1, progressPercent: 0,
        topics: [{ id: 101, title: "Animasi", orderIndex: 1, state: "in_progress" }],
      },
      {
        id: "12", title: "Python Dasar", status: "paused", completedCount: 0, totalTopics: 1, progressPercent: 0,
        topics: [{ id: 201, title: "Output", orderIndex: 1, state: "locked" }],
      },
    ]);
  });

  it("fails closed when an enrollment or any progress query fails", async () => {
    mocks.from.mockImplementation((table: string) => query(table, {
      data: table === "student_modules" ? [{ module_id: 11, status: "active" }] : null,
      error: table === "modules" ? new Error("database unavailable") : null,
    }));
    await expect(getStudentEnrolledModules("student-a")).rejects.toThrow("Unable to load enrolled module curriculum.");
  });

  it("fails closed when student progress cannot be loaded", async () => {
    mocks.from.mockImplementation((table: string) => query(table, {
      data: table === "student_modules" ? [{ module_id: 11, status: "active" }] : [],
      error: table === "stage3_test_student_topic_stage_progress" ? new Error("database unavailable") : null,
    }));
    await expect(getStudentEnrolledModules("student-a")).rejects.toThrow("Unable to load enrolled module progress.");
  });
});
