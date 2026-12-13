import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireTeacher: vi.fn(),
  getTutorReportDetail: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
}));

vi.mock("@/lib/security/request-origin", () => ({
  isSameOriginRequest: mocks.sameOrigin,
}));
vi.mock("@/lib/auth/require-admin", () => ({
  requireTeacher: mocks.requireTeacher,
  AuthorizationError: class AuthorizationError extends Error {
    status: number;
    constructor(status = 403) {
      super("Not authorized");
      this.status = status;
    }
  },
}));
vi.mock("@/lib/lesson-engine/tutor", () => ({
  getTutorReportDetail: mocks.getTutorReportDetail,
}));
vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));

const studentId = "123e4567-e89b-42d3-a456-426614174000";
const context = { params: Promise.resolve({ meetingId: "101", studentId }) };
const request = () => new Request("https://preview.example.test/api/tutor/reports/101/student/submit", {
  method: "POST",
  headers: { origin: "https://preview.example.test" },
});

describe("POST tutor report submit route negative cases", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireTeacher.mockResolvedValue({ user: { id: "tutor-a" } });
  });

  it("rejects cross-origin requests before checking the tutor session", async () => {
    mocks.sameOrigin.mockReturnValue(false);

    const response = await POST(request(), context);

    expect(response.status).toBe(403);
    expect(mocks.requireTeacher).not.toHaveBeenCalled();
    expect(mocks.getTutorReportDetail).not.toHaveBeenCalled();
  });

  it("rejects malformed meeting identifiers", async () => {
    const response = await POST(request(), {
      params: Promise.resolve({ meetingId: "not-a-number", studentId }),
    });

    expect(response.status).toBe(400);
    expect(mocks.getTutorReportDetail).not.toHaveBeenCalled();
  });

  it("submits a valid tutor report even when the student has not submitted a project", async () => {
    const maybeSingle = vi.fn().mockResolvedValue({ data: { id: "report-1" }, error: null });
    const select = vi.fn(() => ({ maybeSingle }));
    const eq4 = vi.fn(() => ({ select }));
    const eq3 = vi.fn(() => ({ eq: eq4 }));
    const eq2 = vi.fn(() => ({ eq: eq3 }));
    const eq1 = vi.fn(() => ({ eq: eq2 }));
    const update = vi.fn(() => ({ eq: eq1 }));
    mocks.createSupabaseAdminClient.mockReturnValue({ from: vi.fn(() => ({ update })) });
    mocks.getTutorReportDetail.mockResolvedValue({
      topic: { id: 28 }, submission: null,
      report: { id: "report-1", status: "draft", version: 1,
        evaluation: { participation: 5, problem_solving: 4, understanding: 3, creativity: 5, independence: 4 },
        tutor_note: "Joni berani mencoba dan semakin mandiri saat menyusun blok." },
    });

    const response = await POST(request(), context);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toMatchObject({ success: true, status: "submitted", version: 2 });
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ status: "submitted", version: 2 }));
  });

  it("does not submit when a project exists but no draft report was saved", async () => {
    mocks.getTutorReportDetail.mockResolvedValue({
      topic: { id: 28 },
      submission: { status: "submitted" },
      report: null,
    });

    const response = await POST(request(), context);

    expect(response.status).toBe(409);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });




  it("requires all five ratings before submitting", async () => {
    mocks.getTutorReportDetail.mockResolvedValue({
      topic: { id: 28 }, submission: { status: "submitted" },
      report: { id: "report-1", status: "draft", version: 1,
        evaluation: { participation: 5, problem_solving: 4, understanding: 3, creativity: 2 },
        tutor_note: "Joni berani mencoba dan terus berkembang." },
    });
    const response = await POST(request(), context);
    expect(response.status).toBe(409);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("rejects a rating outside the 1-to-5 range", async () => {
    mocks.getTutorReportDetail.mockResolvedValue({
      topic: { id: 28 }, submission: { status: "submitted" },
      report: { id: "report-1", status: "draft", version: 1,
        evaluation: { participation: 6, problem_solving: 4, understanding: 3, creativity: 5, independence: 4 },
        tutor_note: "Joni berani mencoba dan terus berkembang." },
    });
    const response = await POST(request(), context);
    expect(response.status).toBe(409);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("requires a non-empty tutor note before submitting", async () => {
    mocks.getTutorReportDetail.mockResolvedValue({
      topic: { id: 28 }, submission: { status: "submitted" },
      report: { id: "report-1", status: "draft", version: 1,
        evaluation: { participation: 5, problem_solving: 4, understanding: 3, creativity: 5, independence: 4 },
        tutor_note: "   " },
    });
    const response = await POST(request(), context);
    expect(response.status).toBe(409);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("submits a report when project, five ratings, and tutor note are valid", async () => {
    const maybeSingle = vi.fn().mockResolvedValue({ data: { id: "report-1" }, error: null });
    const select = vi.fn(() => ({ maybeSingle }));
    const eq4 = vi.fn(() => ({ select }));
    const eq3 = vi.fn(() => ({ eq: eq4 }));
    const eq2 = vi.fn(() => ({ eq: eq3 }));
    const eq1 = vi.fn(() => ({ eq: eq2 }));
    const update = vi.fn(() => ({ eq: eq1 }));
    mocks.createSupabaseAdminClient.mockReturnValue({ from: vi.fn(() => ({ update })) });
    mocks.getTutorReportDetail.mockResolvedValue({
      topic: { id: 28 }, submission: { status: "submitted" },
      report: { id: "report-1", status: "draft", version: 2,
        evaluation: { participation: 5, problem_solving: 4, understanding: 3, creativity: 5, independence: 4 },
        tutor_note: "Joni berani mencoba dan semakin mandiri saat menyusun blok." },
    });
    const response = await POST(request(), context);
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body).toMatchObject({ success: true, status: "submitted", version: 3 });
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ status: "submitted", version: 3 }));
  });

});
