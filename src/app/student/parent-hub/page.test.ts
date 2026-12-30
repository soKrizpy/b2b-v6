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
  reportsQuery: null as any,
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
    not: vi.fn().mockReturnThis(),
    lte: vi.fn().mockReturnThis(),
    is: vi.fn().mockReturnThis(),
    limit: vi.fn().mockResolvedValue(result),
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.requireStudent.mockResolvedValue({ user: { id: "student-session-id" } });
  mocks.getStudentEnrolledModules.mockResolvedValue([]);
  mocks.getBeginToScratchTopicList.mockResolvedValue({
    module: { id: 29, title: "Scratch Beginner" },
    topics: [{ id: 101, title: "Topik 1", order_index: 1, status: "Belum dimulai", stageCount: 0,
      hasSubmission: false, reportStatus: "pending", bestScore: null, attemptCount: 0,
      attemptHistory: [], tutorEvaluation: null, tutorNote: null }],
  });
  mocks.submissionQuery = query({ data: [], error: null });
  mocks.reviewQuery = query({ data: [], error: null });
  mocks.reportsQuery = query({ data: [], error: null });
  mocks.from.mockImplementation((table: string) => {
    if (table === "stage3_test_session_reports" || table === "session_reports") return mocks.reportsQuery;
    if (table === "stage4_test_project_submissions" || table === "lesson_engine_project_submissions") return mocks.submissionQuery;
    return mocks.reviewQuery;
  });
  mocks.createSupabaseAdminClient.mockReturnValue({ from: mocks.from });
});

describe("Student Parent Hub server boundary", () => {
  it.each([401, 403])("redirects unauthorized role status %i before reading reports", async (status) => {
    mocks.requireStudent.mockRejectedValue(new AuthorizationError("Not allowed", status as 401 | 403));
    await expect(StudentParentHubPage()).rejects.toThrow("REDIRECT:/akses-ditolak");
    expect(mocks.getBeginToScratchTopicList).not.toHaveBeenCalled();
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("scopes project and review reads to the verified session and ignores any URL studentId attempt", async () => {
    const pageWithSpoofedParams = StudentParentHubPage as unknown as (props?: unknown) => Promise<React.ReactElement>;
    await expect(
      pageWithSpoofedParams({ searchParams: Promise.resolve({ studentId: "student-b-id", id: "student-b-id" }) })
    ).resolves.toBeTruthy();
    expect(mocks.getBeginToScratchTopicList).toHaveBeenCalledWith("student-session-id", 29);
    expect(mocks.getBeginToScratchTopicList).not.toHaveBeenCalledWith("student-b-id");
    expect(mocks.from).toHaveBeenNthCalledWith(1, "stage3_test_session_reports");
    expect(mocks.reportsQuery.select).toHaveBeenCalledWith("id,meeting_id,topic_id,taught_content,evaluation,tutor_note,submitted_at,status,topics(title)");
    expect(mocks.from).toHaveBeenNthCalledWith(2, "stage4_test_project_submissions");
    expect(mocks.from).toHaveBeenNthCalledWith(3, "stage4_test_project_reviews");
    expect(mocks.reportsQuery.eq).toHaveBeenCalledWith("student_id", "student-session-id");
    expect(mocks.reportsQuery.eq).toHaveBeenCalledWith("status", "submitted");
    expect(mocks.submissionQuery.eq).toHaveBeenCalledWith("student_id", "student-session-id");
    expect(mocks.reviewQuery.eq).toHaveBeenCalledWith("student_id", "student-session-id");
    expect(mocks.submissionQuery.eq).not.toHaveBeenCalledWith("student_id", "student-b-id");
    expect(mocks.submissionQuery.in).toHaveBeenCalledWith("topic_id", [101]);
    expect(mocks.reviewQuery.in).toHaveBeenCalledWith("topic_id", [101]);
  });

  it("shows Belum dinilai for empty scores, best quiz score over latest attempt, and allows http/https links only", async () => {
    mocks.getBeginToScratchTopicList.mockResolvedValue({
      module: { id: 29, title: "Scratch Beginner" },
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

  it("renders the three-layer parent-friendly summary without duplicated topic or tutor feedback blocks", async () => {
    mocks.getBeginToScratchTopicList.mockResolvedValue({
      module: { id: 29, title: "Scratch Beginner" },
      topics: [{
        id: 101, title: "Topik 1", order_index: 1, status: "Belum dimulai", stageCount: 0,
        hasSubmission: false, reportStatus: "pending", bestScore: null, attemptCount: 0,
        attemptHistory: [], tutorEvaluation: null, tutorNote: null,
      }],
    });
    const html = renderToStaticMarkup(await StudentParentHubPage());
    expect(html).toContain("Progres modul belajar");
    expect(html).toContain("Kehadiran");
    expect(html).toContain("Menunggu Tutor");
    expect(html).toContain("Proyek disetujui");
    expect(html).toContain("Perlu revisi");
    expect(html).toContain("Catatan Tutor Terbaru");
    expect(html).toContain("Perkembangan per Topik &amp; Proyek");
    expect(html).toContain("Riwayat Kehadiran");
    expect(html).toContain("Laporan Bulanan, Sertifikat &amp; Ujian Akhir Modul");
    expect(html).not.toContain("Ringkasan Pencapaian Final Boss");
    expect(html).not.toContain("Tautan berbagi aman tidak tersedia pada riwayat ini.");
    expect((html.match(/Topik selesai/g) ?? []).length).toBe(1);
  });

  it("does not issue project-history queries when no released topics exist", async () => {
    mocks.getBeginToScratchTopicList.mockResolvedValue({
      module: { id: 29, title: "Scratch Beginner" }, topics: [],
    });
    await expect(StudentParentHubPage()).resolves.toBeTruthy();
    expect(mocks.createSupabaseAdminClient).toHaveBeenCalled();
    expect(mocks.from).toHaveBeenCalledWith("stage3_test_session_reports");
    expect(mocks.from).not.toHaveBeenCalledWith("stage4_test_project_submissions");
    expect(mocks.from).not.toHaveBeenCalledWith("stage4_test_project_reviews");
  });

  it("shows submitted tutor reports even when their topic is not released in the Quest Map", async () => {
    mocks.getBeginToScratchTopicList.mockResolvedValue({ module: { id: 29, title: "Scratch Beginner" }, topics: [] });
    mocks.reportsQuery = query({ data: [{
      id: "report-joni", meeting_id: 589, topic_id: 28,
      topics: { title: "Mengenal Scratch dan Area Kerja" }, taught_content: "Mengenal area kerja Scratch",
      evaluation: { participation: 5, problem_solving: 4, understanding: 5, creativity: 4, independence: 5 },
      tutor_note: "Joni melakukan hal yang luar biasa", submitted_at: "2026-12-13T10:16:00Z", status: "submitted",
    }], error: null });
    const html = renderToStaticMarkup(await StudentParentHubPage());
    expect(html).toContain("Laporan Sesi Tutor");
    expect(html).toContain("Mengenal Scratch dan Area Kerja");
    expect(html).toContain("Joni melakukan hal yang luar biasa");
    expect(html).toContain("Pemecahan Masalah");
    expect(html).not.toContain("Belum ada laporan sesi yang dikirim Tutor.");
    expect(mocks.reportsQuery.eq).toHaveBeenCalledWith("student_id", "student-session-id");
  });

  it("shows the operational session date beside the submission date and hides non-submitted rows", async () => {
    vi.stubEnv("LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED", "true");
    try {
      mocks.getBeginToScratchTopicList.mockResolvedValue({
        module: { id: 29, title: "Scratch Beginner" }, topics: [],
      });
      mocks.reportsQuery = query({
        data: [
          {
            id: "report-submitted",
            meeting_id: 589,
            topic_id: 28,
            session_date: "2026-12-12",
            topic: "Mengenal Scratch",
            taught_content: "Area kerja Scratch",
            evaluation: {},
            tutor_note: "Bagus!",
            submitted_at: "2026-12-11T17:00:00.000Z",
            status: "submitted",
          },
          {
            id: "report-draft",
            meeting_id: 590,
            topic_id: 29,
            session_date: "2026-12-12",
            topic: "Draft yang tidak boleh terlihat",
            taught_content: "",
            evaluation: {},
            tutor_note: "",
            submitted_at: "2026-12-11T17:30:00.000Z",
            status: "draft",
          },
        ],
        error: null,
      });
      const html = renderToStaticMarkup(await StudentParentHubPage());
      expect(mocks.from).toHaveBeenCalledWith("session_reports");
      expect(mocks.reportsQuery.select).toHaveBeenCalledWith(
        "id,meeting_id,topic_id,session_date,topic,taught_content,evaluation,tutor_note,submitted_at,status"
      );
      expect(html).toContain("Tanggal pertemuan");
      expect(html).toContain("Tanggal dikirim");
      expect(html).toContain("12/12/2026");
      expect(html).not.toContain("Draft yang tidak boleh terlihat");
    } finally {
      vi.unstubAllEnvs();
    }
  });


  it("scopes attendance, published reports, certificates, and Final Boss attempts to the verified student", async () => {
    mocks.getStudentEnrolledModules.mockResolvedValue([
      { id: "29", title: "Scratch Beginner", status: "active", completedCount: 0, totalTopics: 1, progressPercent: 0, topics: [] },
    ]);
    mocks.from.mockImplementation((table: string) => {
      if (table === "stage3_test_session_reports" || table === "session_reports") return mocks.reportsQuery;
      if (table === "stage4_test_project_submissions" || table === "lesson_engine_project_submissions") return mocks.submissionQuery;
      if (table === "module_assessments") return query({ data: [{ id: 77, module_id: 29, title: "Final Boss" }], error: null });
      return mocks.reviewQuery;
    });
    await expect(StudentParentHubPage()).resolves.toBeTruthy();
    expect(mocks.from).toHaveBeenCalledWith("meeting_students");
    expect(mocks.from).toHaveBeenCalledWith("monthly_evaluations");
    expect(mocks.from).toHaveBeenCalledWith("certificates");
    expect(mocks.from).toHaveBeenCalledWith("module_assessment_attempts");
    expect(mocks.reviewQuery.eq).toHaveBeenCalledWith("student_id", "student-session-id");
    expect(mocks.reviewQuery.eq).not.toHaveBeenCalledWith("student_id", "student-b-id");
    expect(mocks.reviewQuery.eq).toHaveBeenCalledWith("status", "published");
  });

  it("propagates tutor-report read failures instead of showing partial or demo data", async () => {
    mocks.reportsQuery.limit.mockResolvedValue({ data: null, error: new Error("read failed") });
    await expect(StudentParentHubPage()).rejects.toThrow("Unable to load Parent Hub tutor reports.");
  });

  it("propagates project-history read failures instead of showing partial or demo data", async () => {
    mocks.submissionQuery.limit.mockResolvedValue({ data: null, error: new Error("read failed") });
    await expect(StudentParentHubPage()).rejects.toThrow("Unable to load Parent Hub project history.");
  });

  it("loads released topics across enrolled non-default modules", async () => {
    mocks.getStudentEnrolledModules.mockResolvedValue([
      { id: "12", title: "Python Dasar", status: "active", completedCount: 0, totalTopics: 1, progressPercent: 0, topics: [] },
    ]);
    mocks.getBeginToScratchTopicList.mockResolvedValue({
      module: { id: 12, title: "Python Dasar" },
      topics: [{
        id: 201, title: "Variabel Python", order_index: 1, status: "Belum dimulai", stageCount: 0,
        hasSubmission: false, reportStatus: "pending", bestScore: null, attemptCount: 0,
        attemptHistory: [], tutorEvaluation: null, tutorNote: null,
      }],
    });
    const html = renderToStaticMarkup(await StudentParentHubPage());
    expect(mocks.getBeginToScratchTopicList).toHaveBeenCalledWith("student-session-id", 12);
    expect(html).toContain("Python Dasar");
    expect(html).toContain("Variabel Python");
  });
});
