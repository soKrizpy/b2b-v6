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
