import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createSupabaseAdminClient: vi.fn(),
  from: vi.fn(),
  getStudentQuestMap: vi.fn(),
  queries: [] as Array<{ table: string; calls: Array<[string, ...unknown[]]> }>,
}));

vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));
vi.mock("@/lib/lesson-engine/quest-map", () => ({
  getStudentQuestMap: mocks.getStudentQuestMap,
}));
vi.mock("@/lib/lesson-engine/student", () => ({
  BEGIN_TO_SCRATCH_MODULE_ID: 29,
}));

import { getStudentFinalBoss } from "./final-boss";

const questionRows = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  question_text: `Pertanyaan ${index + 1}`,
  option_a: "A",
  option_b: "B",
  option_c: "C",
  option_d: "D",
}));

function query(table: string) {
  const record = { table, calls: [] as Array<[string, ...unknown[]]> };
  mocks.queries.push(record);
  const builder: Record<string, unknown> = {};
  for (const method of ["select", "eq", "order"]) {
    builder[method] = (...args: unknown[]) => {
      record.calls.push([method, ...args]);
      return builder;
    };
  }
  const response = table === "module_assessments"
    ? { data: { id: 2, title: "Ujian Modul Scratch Beginner" }, error: null }
    : table === "module_assessment_questions"
      ? { data: questionRows, error: null }
      : { data: [{ attempt_number: 1, score: 80, best_score: 80, total_questions: 20, correct_count: 16, submitted_at: "2026-12-08T10:00:00.000Z" }], error: null };
  builder.maybeSingle = () => Promise.resolve(response);
  builder.then = (resolve: (value: typeof response) => unknown, reject?: (reason: unknown) => unknown) =>
    Promise.resolve(response).then(resolve, reject);
  return builder;
}

describe("getStudentFinalBoss", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.queries.length = 0;
    mocks.getStudentQuestMap.mockResolvedValue({ activeModule: true, finalBossUnlocked: true, finalBossAssessmentId: 2, module: { id: 29, title: "Scratch Beginner" } });
    mocks.createSupabaseAdminClient.mockReturnValue({ from: mocks.from });
    mocks.from.mockImplementation((table: string) => query(table));
  });

  it("does not query assessment content or attempts before the server-side gate is unlocked", async () => {
    mocks.getStudentQuestMap.mockResolvedValue({ activeModule: false, finalBossUnlocked: false });

    const result = await getStudentFinalBoss("student-a");

    expect(result).toMatchObject({ unlocked: false, questions: [], attempts: [] });
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("loads exactly twenty questions and only the authenticated student's attempts", async () => {
    const result = await getStudentFinalBoss("student-a");

    expect(result.unlocked).toBe(true);
    expect(result.questions).toHaveLength(20);
    expect(result.attempts).toEqual([expect.objectContaining({
      attemptNumber: 1,
      score: 80,
      bestScore: 80,
    })]);
    expect(mocks.getStudentQuestMap).toHaveBeenCalledWith("student-a");
    expect(mocks.queries.find((entry) => entry.table === "module_assessments")?.calls).toContainEqual([
      "eq", "id", 2,
    ]);
    expect(mocks.queries.find((entry) => entry.table === "module_assessment_attempts")?.calls).toEqual(expect.arrayContaining([
      ["eq", "student_id", "student-a"],
      ["eq", "assessment_id", 2],
    ]));
  });

  it("fails closed when the configured assessment does not contain twenty questions", async () => {
    mocks.from.mockImplementation((table: string) => {
      const builder = query(table) as Record<string, any>;
      if (table === "module_assessment_questions") {
        builder.then = (resolve: (value: unknown) => unknown) => Promise.resolve({
          data: questionRows.slice(0, 19),
          error: null,
        }).then(resolve);
      }
      return builder;
    });

    await expect(getStudentFinalBoss("student-a")).rejects.toThrow(
      "The Scratch Forest Final Boss must contain exactly 20 questions.",
    );
  });
});
