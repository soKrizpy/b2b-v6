import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createSupabaseAdminClient: vi.fn(),
  from: vi.fn(),
  getBeginToScratchTopicList: vi.fn(),
  queries: [] as Array<{ table: string; calls: Array<[string, ...unknown[]]> }>,
}));

vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));
vi.mock("@/lib/lesson-engine/student", () => ({
  BEGIN_TO_SCRATCH_MODULE_ID: 11,
  getBeginToScratchTopicList: mocks.getBeginToScratchTopicList,
}));

import { getStudentQuestMap } from "./quest-map";

type Response = { data: unknown; error: unknown };

function query(table: string, response: Response) {
  const record = { table, calls: [] as Array<[string, ...unknown[]]> };
  mocks.queries.push(record);
  const builder: Record<string, unknown> = {};
  for (const method of ["select", "eq", "not", "order", "limit"]) {
    builder[method] = (...args: unknown[]) => {
      record.calls.push([method, ...args]);
      return builder;
    };
  }
  builder.maybeSingle = () => Promise.resolve(response);
  builder.then = (resolve: (value: Response) => unknown, reject?: (reason: unknown) => unknown) =>
    Promise.resolve(response).then(resolve, reject);
  return builder;
}

const curriculum = Array.from({ length: 16 }, (_, index) => ({
  id: index + 1,
  title: `Topik ${index + 1}`,
  order_index: index + 1,
  engine_topic_id: `scratch-topic-${index + 1}`,
}));
const activeModule = { id: 11, title: "Begin to Scratch", level: "Beginner", is_active: true };

describe("getStudentQuestMap", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.queries.length = 0;
    mocks.createSupabaseAdminClient.mockReturnValue({ from: mocks.from });
    mocks.from.mockImplementation((table: string) => query(table, {
      data: table === "topics" ? curriculum : { id: 1 },
      error: null,
    }));
    mocks.getBeginToScratchTopicList.mockResolvedValue({ module: activeModule, topics: [] });
  });

  it("requires a student identity before making database calls", async () => {
    await expect(getStudentQuestMap(" ")).rejects.toThrow("Student identity is required.");
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("loads only the published curriculum and the authenticated student's active assignment", async () => {
    await getStudentQuestMap("student-a");
    expect(mocks.getBeginToScratchTopicList).toHaveBeenCalledWith("student-a");
    expect(mocks.queries.find((entry) => entry.table === "topics")?.calls).toEqual(expect.arrayContaining([
      ["eq", "module_id", 11],
      ["eq", "status", "published"],
      ["not", "published_at", "is", null],
      ["order", "order_index", { ascending: true }],
    ]));
    expect(mocks.queries.find((entry) => entry.table === "student_modules")?.calls).toEqual(expect.arrayContaining([
      ["eq", "student_id", "student-a"],
      ["eq", "module_id", 11],
      ["eq", "status", "active"],
      ["limit", 1],
    ]));
  });

  it("maps all sixteen nodes and unlocks Final Boss only when every node is complete and the module is active", async () => {
    mocks.getBeginToScratchTopicList.mockResolvedValue({
      module: activeModule,
      topics: curriculum.map((topic) => ({ ...topic, isCompleted: true, stageCount: 5, hasSubmission: true })),
    });
    const result = await getStudentQuestMap("student-a");
    expect(result.nodes).toHaveLength(16);
    expect(result.nodes.every((node) => node.state === "completed")).toBe(true);
    expect(result).toMatchObject({
      activeModule: true,
      finalBossUnlocked: true,
      completedCount: 16,
      availableCount: 0,
      inProgressCount: 0,
    });
  });

  it("keeps Final Boss locked when one of sixteen topics is not complete", async () => {
    mocks.getBeginToScratchTopicList.mockResolvedValue({
      module: activeModule,
      topics: curriculum.slice(0, 15).map((topic) => ({ ...topic, isCompleted: true, stageCount: 5, hasSubmission: true })),
    });
    const result = await getStudentQuestMap("student-a");
    expect(result.nodes).toHaveLength(16);
    expect(result.finalBossUnlocked).toBe(false);
    expect(result.completedCount).toBe(15);
    expect(result.nodes[15].state).toBe("locked");
  });

  it("keeps Final Boss locked when the module assignment is not active", async () => {
    mocks.from.mockImplementation((table: string) => query(table, {
      data: table === "topics" ? curriculum : null,
      error: null,
    }));
    mocks.getBeginToScratchTopicList.mockResolvedValue({
      module: { ...activeModule, is_active: false },
      topics: [],
    });
    const result = await getStudentQuestMap("student-a");
    expect(result.activeModule).toBe(false);
    expect(result.finalBossUnlocked).toBe(false);
    expect(result.nodes.every((node) => node.state === "locked")).toBe(true);
  });

  it("fails closed when curriculum or active-assignment lookup fails", async () => {
    mocks.from.mockImplementation((table: string) => query(table, {
      data: table === "topics" ? curriculum : null,
      error: table === "student_modules" ? new Error("database unavailable") : null,
    }));
    await expect(getStudentQuestMap("student-a")).rejects.toThrow("Unable to load the student's Quest Map.");
  });
});
