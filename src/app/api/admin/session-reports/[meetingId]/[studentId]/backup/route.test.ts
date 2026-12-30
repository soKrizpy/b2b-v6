import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireAdmin: vi.fn(),
  rpc: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
}));
vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireAdmin: mocks.requireAdmin,
  AuthorizationError: class AuthorizationError extends Error { status: number; constructor(message: string, status: 401 | 403 = 403) { super(message); this.status = status; } },
}));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));

const studentId = "123e4567-e89b-42d3-a456-426614174000";
const context = { params: Promise.resolve({ meetingId: "101", studentId }) };
const payload = {
  evaluation: { participation: 5, problem_solving: 4, understanding: 3, creativity: 5, independence: 4 },
  tutorNote: "Siswa menunjukkan kemajuan dan berani mencoba solusi.",
};
const request = (body: unknown = payload) => new Request("https://preview.example.test/api/admin/session-reports/101/student/backup", {
  method: "POST", headers: { origin: "https://preview.example.test", "content-type": "application/json" }, body: JSON.stringify(body),
});

describe("Admin backup report endpoint", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-a" } });
    mocks.rpc.mockResolvedValue({ data: { success: true, status: "submitted" }, error: null });
    mocks.createSupabaseAdminClient.mockReturnValue({ rpc: mocks.rpc });
  });

  it("uses requireAdmin and the separate atomic RPC, never the Tutor guard", async () => {
    const response = await POST(request(), context);
    expect(response.status).toBe(200);
    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.rpc).toHaveBeenCalledWith("admin_submit_session_report_backup", expect.objectContaining({
      p_actor_admin_id: "admin-a", p_meeting_id: 101, p_student_id: studentId,
    }));
  });

  it("rejects a non-Admin before calling the RPC", async () => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Admin required", 403));
    const response = await POST(request(), context);
    expect(response.status).toBe(403);
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("maps the server-side ten-minute gate to HTTP 409", async () => {
    mocks.rpc.mockResolvedValue({ data: null, error: { message: "backup_not_yet_available" } });
    const response = await POST(request(), context);
    expect(response.status).toBe(409);
    expect((await response.json()).error).toContain("10 menit");
  });

  it("maps an already-submitted report to HTTP 409", async () => {
    mocks.rpc.mockResolvedValue({ data: null, error: { message: "report_already_submitted" } });
    const response = await POST(request(), context);
    expect(response.status).toBe(409);
    expect((await response.json()).error).toContain("sudah terkirim");
  });

  it("rejects missing rating or tutor note before calling the RPC", async () => {
    const response = await POST(request({ evaluation: { participation: 5 }, tutorNote: "" }), context);
    expect(response.status).toBe(400);
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
});
