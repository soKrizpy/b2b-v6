import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ getStudentEnrolledModules: vi.fn(), createSupabaseAdminClient: vi.fn() }));
vi.mock("@/lib/student/enrolled-modules", () => ({
  getStudentEnrolledModules: mocks.getStudentEnrolledModules,
}));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));
import { getStudentQuestMap } from "./quest-map";

const topics = Array.from({ length: 16 }, (_, index) => ({
  id: index + 101, title: `Topik ${index + 1}`, orderIndex: index + 1,
  state: "completed" as const,
}));
const module29 = {
  id: "29", title: "Scratch Beginner", status: "active" as const,
  completedCount: 16, totalTopics: 16, progressPercent: 100, topics,
};

describe("getStudentQuestMap", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getStudentEnrolledModules.mockResolvedValue([module29]);
    mocks.createSupabaseAdminClient.mockReturnValue({ from: vi.fn(() => ({
      select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: { id: 2 }, error: null }) }) }),
    })) });
  });

  it("requires a student identity", async () => {
    await expect(getStudentQuestMap(" ")).rejects.toThrow("Student identity is required.");
    expect(mocks.getStudentEnrolledModules).not.toHaveBeenCalled();
  });

  it("builds the selected module map from the student's enrollment, including non-default module IDs", async () => {
    mocks.getStudentEnrolledModules.mockResolvedValue([{ ...module29, topics: topics.map((topic, index) => index === 15 ? { ...topic, state: "in_progress" as const } : topic) }]);
    const result = await getStudentQuestMap("student-a", 29);
    expect(mocks.getStudentEnrolledModules).toHaveBeenCalledWith("student-a");
    expect(result.nodes).toHaveLength(16);
    expect(result.nodes[0]).toMatchObject({ id: 101, title: "Topik 1", state: "completed" });
    expect(result.module).toMatchObject({ id: 29, title: "Scratch Beginner", is_active: true });
    expect(result.activeModule).toBe(true);
    expect(result.finalBossUnlocked).toBe(false);
  });

  it("unlocks Final Boss after all sixteen Scratch Beginner topics are completed", async () => {
    const result = await getStudentQuestMap("student-a", 29);
    expect(result.finalBossUnlocked).toBe(true);
    expect(result.finalBossAssessmentId).toBe(2);
  });

  it("does not unlock Final Boss when the selected module has no assessment", async () => {
    mocks.getStudentEnrolledModules.mockResolvedValue([{
      ...module29, id: "11", title: "Begin to Scratch",
    }]);
    mocks.createSupabaseAdminClient.mockReturnValue({ from: vi.fn(() => ({
      select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null, error: null }) }) }),
    })) });
    const result = await getStudentQuestMap("student-a", 11);
    expect(result.finalBossUnlocked).toBe(false);
    expect(result.finalBossAssessmentId).toBe(null);
  });

  it("selects the first active enrollment when no module is specified", async () => {
    const paused = { ...module29, id: "30", status: "paused" as const };
    mocks.getStudentEnrolledModules.mockResolvedValue([paused, module29]);
    const result = await getStudentQuestMap("student-a");
    expect(result.module?.id).toBe(29);
  });

  it("fails closed when enrollment lookup fails", async () => {
    mocks.getStudentEnrolledModules.mockRejectedValue(new Error("database unavailable"));
    await expect(getStudentQuestMap("student-a")).rejects.toThrow("database unavailable");
  });
});
