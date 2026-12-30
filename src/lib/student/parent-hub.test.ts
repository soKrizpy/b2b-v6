import { describe, expect, it } from "vitest";
import { addParentHubModuleContext, attachParentHubProjectReviews, filterSubmittedParentHubReports } from "./parent-hub";

describe("Parent Hub project review history", () => {
  it("attaches decisions and feedback to the matching immutable submission version", () => {
    const result = attachParentHubProjectReviews([
      { id: "v2", topic_id: 11, version: 2, submission_url: "https://example.com/v2", submission_note: null, submitted_at: "2026-12-04T10:00:00Z" },
      { id: "v1", topic_id: 11, version: 1, submission_url: "https://example.com/v1", submission_note: "First", submitted_at: "2026-12-03T10:00:00Z" },
    ], [
      { submission_version_id: "v1", decision: "revision_requested", feedback: "Please improve the explanation.", reviewed_at: "2026-12-03T11:00:00Z" },
      { submission_version_id: "v2", decision: "approved", feedback: "Good work.", reviewed_at: "2026-12-04T11:00:00Z" },
    ]);

    expect(result.map((row) => row.id)).toEqual(["v1", "v2"]);
    expect(result[0].review?.decision).toBe("revision_requested");
    expect(result[1].review?.decision).toBe("approved");
  });

  it("keeps unreviewed versions visible and ignores unsupported review decisions", () => {
    const result = attachParentHubProjectReviews([
      { id: "v1", topic_id: 11, version: 1, submission_url: null, submission_note: null, submitted_at: "2026-12-03T10:00:00Z" },
    ], [
      { submission_version_id: "v1", decision: "pending", feedback: "", reviewed_at: "2026-12-03T11:00:00Z" },
    ]);

    expect(result[0].review).toBeNull();
  });

  it("selects the newest review if duplicate rows are returned", () => {
    const result = attachParentHubProjectReviews([
      { id: "v1", topic_id: 11, version: 1, submission_url: null, submission_note: null, submitted_at: "2026-12-03T10:00:00Z" },
    ], [
      { submission_version_id: "v1", decision: "revision_requested", feedback: "Revise.", reviewed_at: "2026-12-03T11:00:00Z" },
      { submission_version_id: "v1", decision: "approved", feedback: "Approved.", reviewed_at: "2026-12-03T12:00:00Z" },
    ]);

    expect(result[0].review).toMatchObject({ decision: "approved", feedback: "Approved." });
  });
});


describe("Parent Hub multi-module topic labels", () => {
  it("keeps the module name with topics that share the same topic number", () => {
    const topics = addParentHubModuleContext([
      { module: { id: 29, title: "Scratch Beginner" }, topics: [{ id: 101, order_index: 0, title: "Gerak" }] },
      { module: { id: 41, title: "App Inventor Beginner" }, topics: [{ id: 201, order_index: 0, title: "Tombol" }] },
    ]);

    expect(topics.map((topic) => ({ number: topic.order_index + 1, moduleTitle: topic.moduleTitle }))).toEqual([
      { number: 1, moduleTitle: "Scratch Beginner" },
      { number: 1, moduleTitle: "App Inventor Beginner" },
    ]);
    expect(new Set(topics.map((topic) => topic.moduleId)).size).toBe(2);
  });
});

describe("Parent Hub submitted session report visibility", () => {
  it("hides drafts, missing submissions, and rows without a submitted timestamp", () => {
    const visible = filterSubmittedParentHubReports([
      { id: "submitted", status: "submitted", submitted_at: "2026-12-12T01:00:00Z" },
      { id: "draft", status: "draft", submitted_at: "2026-12-12T01:00:00Z" },
      { id: "missing", status: "missing", submitted_at: null },
      { id: "invalid", status: "submitted", submitted_at: null },
    ]);

    expect(visible.map((report) => report.id)).toEqual(["submitted"]);
  });
});


describe("Parent Hub attendance and publication safety", () => {
  it("rechecks student ownership before returning any student rows", async () => {
    const { filterParentHubStudentRows } = await import("./parent-hub");
    expect(filterParentHubStudentRows([
      { student_id: "student-a", value: "own" },
      { student_id: "student-b", value: "other" },
    ], "student-a")).toEqual([{ student_id: "student-a", value: "own" }]);
  });

  it("shows only published monthly reports belonging to the signed-in student", async () => {
    const { filterPublishedParentHubReports } = await import("./parent-hub");
    expect(filterPublishedParentHubReports([
      { student_id: "student-a", period: "2026-12", summary: "Aman", status: "published", published_at: "2026-12-20T00:00:00Z" },
      { student_id: "student-a", period: "2026-11", summary: "Draft", status: "draft", published_at: null },
      { student_id: "student-b", period: "2026-12", summary: "Siswa lain", status: "published", published_at: "2026-12-20T00:00:00Z" },
    ], "student-a").map((row) => row.summary)).toEqual(["Aman"]);
  });

  it("returns clean zero-count attendance for an empty history and ignores unrecorded defaults", async () => {
    const { buildParentHubAttendance } = await import("./parent-hub");
    expect(buildParentHubAttendance([
      { meeting_id: 1, attendance_status: "absen", attendance_recorded_at: null },
    ], [])).toEqual({ totals: { hadir: 0, telat: 0, absen: 0 }, recent: [] });
  });

  it("counts only recorded attendance and returns the five latest meetings", async () => {
    const { buildParentHubAttendance } = await import("./parent-hub");
    const meetings = Array.from({ length: 6 }, (_, index) => ({
      id: index + 1, title: "Sesi " + (index + 1), meeting_date: "2026-12-" + String(index + 1).padStart(2, "0") + "T10:00:00Z",
    }));
    const result = buildParentHubAttendance(meetings.map((meeting, index) => ({
      meeting_id: meeting.id, attendance_status: index === 0 ? "telat" : "hadir", attendance_recorded_at: "2026-12-30T00:00:00Z",
    })), meetings);
    expect(result.totals).toEqual({ hadir: 5, telat: 1, absen: 0 });
    expect(result.recent).toHaveLength(5);
    expect(result.recent[0].meetingId).toBe(6);
  });

  it("summarizes Final Boss attempts only for this student and active module assessments", async () => {
    const { buildParentHubFinalBossSummary } = await import("./parent-hub");
    const result = buildParentHubFinalBossSummary(
      [{ id: 29, title: "Scratch Beginner" }],
      [{ id: 7, module_id: 29 }, { id: 8, module_id: 30 }],
      [
        { student_id: "student-a", assessment_id: 7, attempt_number: 1, score: 70, best_score: 70, submitted_at: "2026-12-01T00:00:00Z" },
        { student_id: "student-a", assessment_id: 7, attempt_number: 2, score: 60, best_score: 70, submitted_at: "2026-12-02T00:00:00Z" },
        { student_id: "student-b", assessment_id: 7, attempt_number: 1, score: 100, best_score: 100, submitted_at: "2026-12-03T00:00:00Z" },
      ], "student-a",
    );
    expect(result[0]).toMatchObject({ attempts: 2, bestScore: 70, status: "Sudah dicoba" });
  });
});
