import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createSupabaseAdminClient: vi.fn(),
  from: vi.fn(),
  queries: [] as Array<{ table: string; calls: Array<[string, ...unknown[]]> }>,
  responses: {} as Record<string, { data: unknown; error: unknown }>,
}));

vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));
vi.mock("@/lib/lesson-engine/storage", () => ({
  isOperationalLessonEngineEnabled: () => false,
}));

import { getReleasedBeginToScratchTopicIds } from "./student";

function query(table: string) {
  const record = { table, calls: [] as Array<[string, ...unknown[]]> };
  mocks.queries.push(record);
  const response = mocks.responses[table] ?? { data: null, error: null };
  const builder: Record<string, unknown> = {};
  for (const method of ["select", "eq", "not", "in", "like", "or", "limit", "order"]) {
    builder[method] = (...args: unknown[]) => {
      record.calls.push([method, ...args]);
      return builder;
    };
  }
  builder.maybeSingle = () => Promise.resolve(response);
  builder.then = (resolve: (value: typeof response) => unknown, reject?: (reason: unknown) => unknown) =>
    Promise.resolve(response).then(resolve, reject);
  return builder;
}

function setup(options: {
  assignment?: unknown;
  moduleActive?: boolean;
  releases?: unknown[];
  errorTable?: string;
} = {}) {
  mocks.queries.length = 0;
  mocks.responses = {
    topics: { data: [{ id: 101 }, { id: 102 }], error: options.errorTable === "topics" ? new Error("read failed") : null },
    student_modules: { data: options.assignment === undefined ? { id: "assignment-1" } : options.assignment, error: options.errorTable === "student_modules" ? new Error("read failed") : null },
    modules: { data: { id: 29, is_active: options.moduleActive ?? true }, error: options.errorTable === "modules" ? new Error("read failed") : null },
    stage3_test_topic_release_events: { data: options.releases ?? [{ topic_id: 101, release_source: "meeting", source_ref: "tutor:meeting-1" }], error: options.errorTable === "stage3_test_topic_release_events" ? new Error("read failed") : null },
  };
  mocks.createSupabaseAdminClient.mockReturnValue({ from: mocks.from });
  mocks.from.mockImplementation((table: string) => query(table));
}

describe("getReleasedBeginToScratchTopicIds", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    setup();
  });

  it("returns explicit Tutor releases for the authenticated student's published curriculum", async () => {
    const released = await getReleasedBeginToScratchTopicIds("student-a");

    expect(released).toEqual([101]);
    expect(mocks.queries.find((entry) => entry.table === "topics")?.calls).toEqual(expect.arrayContaining([
      ["eq", "module_id", 29],
      ["eq", "status", "published"],
      ["not", "published_at", "is", null],
    ]));
    expect(mocks.queries.find((entry) => entry.table === "student_modules")?.calls).toEqual(expect.arrayContaining([
      ["eq", "student_id", "student-a"],
      ["eq", "module_id", 29],
      ["eq", "status", "active"],
    ]));
    expect(mocks.queries.find((entry) => entry.table === "stage3_test_topic_release_events")?.calls).toEqual(expect.arrayContaining([
      ["eq", "student_id", "student-a"],
      ["in", "topic_id", [101, 102]],
      ["in", "release_source", ["meeting", "admin_release"]],
    ]));
  });

  it("returns explicit Admin releases without widening Tutor release permissions", async () => {
    setup({ releases: [{ topic_id: 102, release_source: "admin_release", source_ref: "admin:student-a:102" }] });

    await expect(getReleasedBeginToScratchTopicIds("student-a")).resolves.toEqual([101, 102]);

    const releaseQuery = mocks.queries.find((entry) => entry.table === "stage3_test_topic_release_events");
    expect(releaseQuery?.calls).toContainEqual(["in", "release_source", ["meeting", "admin_release"]]);
    expect(releaseQuery?.calls.some(([method]) => method === "or")).toBe(false);
  });

  it("does not expose topics without an active student-module assignment", async () => {
    setup({ assignment: null });
    await expect(getReleasedBeginToScratchTopicIds("student-a")).resolves.toEqual([]);
  });

  it("does not expose topics when the module itself is inactive", async () => {
    setup({ moduleActive: false });
    await expect(getReleasedBeginToScratchTopicIds("student-a")).resolves.toEqual([]);
  });

  it("keeps only topic 1 automatically open when release history is empty", async () => {
    setup({ releases: [] });
    await expect(getReleasedBeginToScratchTopicIds("student-a")).resolves.toEqual([101]);
  });

  it("fails closed when curriculum, assignment, module, or release history cannot be read", async () => {
    for (const table of ["topics", "student_modules", "modules", "stage3_test_topic_release_events"]) {
      setup({ errorTable: table });
      await expect(getReleasedBeginToScratchTopicIds("student-a")).rejects.toThrow();
    }
  });

  it("reuses the supplied curriculum but still rechecks the student's active assignment", async () => {
    setup({ assignment: null });
    await expect(getReleasedBeginToScratchTopicIds("student-a", {
      topicIds: [101],
      moduleActive: true,
    })).resolves.toEqual([]);

    const queriedTables = mocks.queries.map((entry) => entry.table);
    expect(queriedTables).toEqual([
      "stage3_test_topic_release_events",
      "stage3_test_student_topic_stage_progress",
      "stage3_test_student_topic_submissions",
      "stage3_test_session_reports",
      "stage3_test_topic_quiz_attempts",
      "student_modules",
    ]);
    expect(mocks.queries.find((entry) => entry.table === "student_modules")?.calls).toEqual(expect.arrayContaining([
      ["eq", "student_id", "student-a"],
      ["eq", "module_id", 29],
      ["eq", "status", "active"],
      ["limit", 1],
    ]));
    expect(queriedTables).not.toContain("topics");
    expect(queriedTables).not.toContain("modules");
  });
});
