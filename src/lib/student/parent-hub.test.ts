import { describe, expect, it } from "vitest";
import { attachParentHubProjectReviews } from "./parent-hub";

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
