import { beforeEach, describe, expect, it, vi } from "vitest";
import { PUT } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireTeacher: vi.fn(),
  getTutorReportDetail: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
  operational: vi.fn(),
}));

vi.mock("@/lib/security/request-origin", () => ({
  isSameOriginRequest: mocks.sameOrigin,
}));
vi.mock("@/lib/security/read-json-body", () => ({
  readJsonBody: async (request: Request) => ({ ok: true, value: await request.json() }),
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
vi.mock("@/lib/lesson-engine/storage", () => ({
  isOperationalLessonEngineEnabled: mocks.operational,
}));
vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));

const studentId = "123e4567-e89b-42d3-a456-426614174000";
const context = { params: Promise.resolve({ meetingId: "101", studentId }) };
const request = (body: unknown = {}) => new Request("https://preview.example.test/api/tutor/reports/101/student", {
  method: "PUT",
  headers: { origin: "https://preview.example.test", "content-type": "application/json" },
  body: JSON.stringify(body),
});

function setupReportSave() {
  const maybeSingle = vi.fn().mockResolvedValue({ data: { id: "report-1" }, error: null });
  const select = vi.fn(() => ({ maybeSingle }));
  const insert = vi.fn(() => ({ select }));
  const from = vi.fn(() => ({ insert }));
  mocks.createSupabaseAdminClient.mockReturnValue({ from });
  return { from, insert };
}

describe("PUT tutor report route module metadata", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireTeacher.mockResolvedValue({ user: { id: "tutor-a" } });
    mocks.operational.mockReturnValue(true);
  });

  it.each([
    ["Scratch Beginner — 16 Topik", 29, 29],
    ["MIT App Inventor Intermediate — 16 Topik", 37, 264],
  ] as const)("stores the verified module title for %s", async (moduleTitle, moduleId, topicId) => {
    const { insert, from } = setupReportSave();
    mocks.getTutorReportDetail.mockResolvedValue({
      meeting: { id: 101, date: "2026-12-26T09:00:00.000Z" },
      topic: { id: topicId, title: "Topik Uji", moduleId },
      module: { id: moduleId, title: moduleTitle },
      report: null,
    });

    const response = await PUT(request({ taughtContent: "Materi", strengths: "Baik" }), context);

    expect(response.status).toBe(200);
    expect(from).toHaveBeenCalledWith("session_reports");
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({
      topic_id: topicId,
      module_name: moduleTitle,
    }));
  });

  it("fails closed when verified module metadata is missing", async () => {
    const { insert } = setupReportSave();
    mocks.getTutorReportDetail.mockResolvedValue({
      meeting: { id: 101, date: "2026-12-26T09:00:00.000Z" },
      topic: { id: 264, title: "Topik Uji", moduleId: 37 },
      module: { id: 37, title: "" },
      report: null,
    });

    const response = await PUT(request(), context);

    expect(response.status).toBe(503);
    expect(insert).not.toHaveBeenCalled();
  });

  it("rejects cross-origin requests before authentication", async () => {
    mocks.sameOrigin.mockReturnValue(false);

    const response = await PUT(request(), context);

    expect(response.status).toBe(403);
    expect(mocks.requireTeacher).not.toHaveBeenCalled();
    expect(mocks.getTutorReportDetail).not.toHaveBeenCalled();
  });
});
