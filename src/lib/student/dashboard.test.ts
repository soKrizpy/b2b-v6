import { describe, expect, it } from "vitest";
import { getStudentNextStep, summarizeStudentDashboard, type StudentDashboardTopic } from "./dashboard";

function makeTopics(completed: number, total: number): StudentDashboardTopic[] {
  return Array.from({ length: total }, (_, index) => ({
    id: index + 1, title: `Topik ${index + 1}`, order_index: index,
    status: index < completed ? "Evaluasi selesai" : "Belum dimulai",
    stageCount: 5, attemptCount: 2, tutorNote: null, tutorReportSubmittedAt: null,
  }));
}

describe("student dashboard module-generic next step", () => {
  it("offers the Final Boss when every published topic in the selected module is complete", () => {
    const summary = summarizeStudentDashboard(makeTopics(16, 16), 16);
    const next = getStudentNextStep(summary);
    expect(next.href).toBe("/student/lessons/final-boss");
    expect(next.title).toBe("Tantangan Terakhir: Final Boss");
    expect(next.description).toContain("Seluruh 16 topik modul ini");
    expect(next.description).not.toContain("Scratch Beginner");
  });

  it("does not offer the Final Boss while any published topic remains incomplete", () => {
    const summary = summarizeStudentDashboard(makeTopics(15, 16), 16);
    const next = getStudentNextStep(summary);
    expect(next.href).toBe("/student/lessons/16");
    expect(next.title).toBe("Mulai Topik Baru: Topik 16");
  });
});
