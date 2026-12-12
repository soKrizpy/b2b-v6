import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireStudent: vi.fn(),
  getBeginToScratchTopicList: vi.fn(),
  getStudentEnrolledModules: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
  redirect: vi.fn((path: string) => { throw new Error("REDIRECT:" + path); }),
  from: vi.fn(),
  submissionQuery: null as any,
  reviewQuery: null as any,
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireStudent: mocks.requireStudent };
});
vi.mock("@/lib/lesson-engine/student", () => ({ getBeginToScratchTopicList: mocks.getBeginToScratchTopicList }));
vi.mock("@/lib/student/enrolled-modules", () => ({ getStudentEnrolledModules: mocks.getStudentEnrolledModules }));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("next/link", () => ({ default: "a" }));
vi.mock("../logout-button", () => ({ default: () => null }));

import StudentParentHubPage from "./page";

function query(result: { data: unknown[]; error: null }) {
  return {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    in: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    limit: vi.fn().mockResolvedValue(result),
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.requireStudent.mockResolvedValue({ user: { id: "student-session-id" } });
  mocks.getStudentEnrolledModules.mockResolvedValue([]);
  mocks.getBeginToScratchTopicList.mockResolvedValue({
    module: { id: 11, title: "Begin to Scratch" },
    topics: [{ id: 101, title: "Topik 1", order_index: 1, status: "Belum dimulai", stageCount: 0,
      hasSubmission: false, reportStatus: "pending", bestScore: null, attemptCount: 0,
      attemptHistory: [], tutorEvaluation: null, tutorNote: null }],
  });
  mocks.submissionQuery = query({ data: [], error: null });
  mocks.reviewQuery = query({ data: [], error: null });
  mocks.from.mockImplementation((table: string) => table === "stage4_test_project_submissions"
    ? mocks.submissionQuery : mocks.reviewQuery);
  mocks.createSupabaseAdminClient.mockReturnValue({ from: mocks.from });
});

describe("Student Parent Hub server boundary", () => {
  it.each([401, 403])("redirects unauthorized role status %i before reading reports", async (status) => {
    mocks.requireStudent.mockRejectedValue(new AuthorizationError("Not allowed", status as 401 | 403));
    await expect(StudentParentHubPage()).rejects.toThrow("REDIRECT:/student/login");
    expect(mocks.getBeginToScratchTopicList).not.toHaveBeenCalled();
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("scopes project and review reads to the verified session and ignores any URL studentId attempt", async () => {
    const pageWithSpoofedParams = StudentParentHubPage as unknown as (props?: unknown) => Promise<React.ReactElement>;
    await expect(
      pageWithSpoofedParams({ searchParams: Promise.resolve({ studentId: "student-b-id", id: "student-b-id" }) })
    ).resolves.toBeTruthy();
    expect(mocks.getBeginToScratchTopicList).toHaveBeenCalledWith("student-session-id");
    expect(mocks.getBeginToScratchTopicList).not.toHaveBeenCalledWith("student-b-id");
    expect(mocks.from).toHaveBeenNthCalledWith(1, "stage4_test_project_submissions");
    expect(mocks.from).toHaveBeenNthCalledWith(2, "stage4_test_project_reviews");
    expect(mocks.submissionQuery.eq).toHaveBeenCalledWith("student_id", "student-session-id");
    expect(mocks.reviewQuery.eq).toHaveBeenCalledWith("student_id", "student-session-id");
    expect(mocks.submissionQuery.eq).not.toHaveBeenCalledWith("student_id", "student-b-id");
    expect(mocks.submissionQuery.in).toHaveBeenCalledWith("topic_id", [101]);
    expect(mocks.reviewQuery.in).toHaveBeenCalledWith("topic_id", [101]);
  });

  it("shows Belum dinilai for empty scores, best quiz score over latest attempt, and allows http/https links only", async () => {
    mocks.getBeginToScratchTopicList.mockResolvedValue({
      module: { id: 11, title: "Begin to Scratch" },
      topics: [
        {
          id: 101,
          title: "Topik 1",
          order_index: 1,
          status: "Quiz kesempatan kedua",
          stageCount: 5,
          hasSubmission: true,
          reportStatus: "submitted",
          bestScore: null,
          attemptCount: 0,
          attemptHistory: [],
          tutorEvaluation: { participation: 4 },
          tutorNote: "Bagus!",
        },
        {
          id: 102,
          title: "Topik 2",
          order_index: 2,
          status: "Evaluasi selesai",
          stageCount: 6,
          hasSubmission: true,
          reportStatus: "submitted",
          bestScore: 95,
          attemptCount: 2,
          attemptHistory: [
            { attemptNumber: 1, score: 95, submittedAt: "2026-12-01T10:00:00Z" },
            { attemptNumber: 2, score: 60, submittedAt: "2026-12-02T10:00:00Z" },
          ],
          tutorEvaluation: null,
          tutorNote: null,
        },
      ],
    });
    mocks.submissionQuery = query({
      data: [
        {
          id: "sub-safe",
          topic_id: 101,
          version: 1,
          submission_url: "https://scratch.mit.edu/projects/123456/",
          submission_note: "Proyek aman",
          submitted_at: "2026-12-01T08:00:00Z",
        },
        {
          id: "sub-unsafe-js",
          topic_id: 101,
          version: 2,
          submission_url: "javascript:alert(1)",
          submission_note: "Tautan berbahaya",
          submitted_at: "2026-12-02T08:00:00Z",
        },
        {
          id: "sub-unsafe-data",
          topic_id: 102,
          version: 1,
          submission_url: "data:text/html,<script>alert(1)</script>",
          submission_note: "Data URI",
          submitted_at: "2026-12-02T09:00:00Z",
        },
      ],
      error: null,
    });

    const html = renderToStaticMarkup(await StudentParentHubPage());
    expect(html).toContain("Belum dinilai");
    expect(html).toContain("95/100");
    expect(html).not.toContain(">0/100<");
    expect(html).toContain("https://scratch.mit.edu/projects/123456/");
    expect(html).not.toContain("javascript:alert(1)");
    expect(html).not.toContain("data:text/html");
  });

  it("does not issue project-history queries when no released topics exist", async () => {
    mocks.getBeginToScratchTopicList.mockResolvedValue({
      module: { id: 11, title: "Begin to Scratch" }, topics: [],
    });
    await expect(StudentParentHubPage()).resolves.toBeTruthy();
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("propagates project-history read failures instead of showing partial or demo data", async () => {
    mocks.submissionQuery.limit.mockResolvedValue({ data: null, error: new Error("read failed") });
    await expect(StudentParentHubPage()).rejects.toThrow("Unable to load Parent Hub project history.");
  });

  it("loads released topics across enrolled non-default modules", async () => {
    mocks.getStudentEnrolledModules.mockResolvedValue([
      { id: "29", title: "Python Dasar", status: "active", completedCount: 0, totalTopics: 1, progressPercent: 0, topics: [] },
    ]);
    mocks.getBeginToScratchTopicList.mockResolvedValue({
      module: { id: 29, title: "Python Dasar" },
      topics: [{
        id: 201, title: "Variabel Python", order_index: 1, status: "Belum dimulai", stageCount: 0,
        hasSubmission: false, reportStatus: "pending", bestScore: null, attemptCount: 0,
        attemptHistory: [], tutorEvaluation: null, tutorNote: null,
      }],
    });
    const html = renderToStaticMarkup(await StudentParentHubPage());
    expect(mocks.getBeginToScratchTopicList).toHaveBeenCalledWith("student-session-id", 29);
    expect(html).toContain("Python Dasar");
    expect(html).toContain("Variabel Python");
  });
});
