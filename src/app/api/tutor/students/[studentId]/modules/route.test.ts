import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireStaff: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
  rpc: vi.fn(),
}));

vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireStaff: mocks.requireStaff,
  AuthorizationError: class AuthorizationError extends Error { status = 403; },
}));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));

const studentId = "10000000-0000-4000-8000-000000000001";
const request = (body: unknown) => new Request("https://preview.example.test/api/tutor/students/" + studentId + "/modules", {
  method: "POST",
  headers: { origin: "https://preview.example.test", "content-type": "application/json" },
  body: JSON.stringify(body),
});
const context = { params: Promise.resolve({ studentId }) };

describe("POST /api/tutor/students/[studentId]/modules", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireStaff.mockResolvedValue({
      user: { id: "teacher-1" },
      profile: { role: "teacher" },
    });
    mocks.rpc.mockResolvedValue({ data: true, error: null });
  });

  it("switches the student's active module through the atomic RPC", async () => {
    const from = vi.fn((table: string) => {
      const q: Record<string, unknown> = {
        select: () => q,
        eq: () => q,
        is: () => q,
        maybeSingle: vi.fn().mockResolvedValue({
          data: table === "profiles" ? { id: studentId, role: "student" }
            : table === "meetings" ? { id: 34, teacher_id: "teacher-1" }
            : table === "meeting_students" ? { student_id: studentId }
            : table === "modules" ? { id: 29 } : null,
          error: null,
        }),
      };
      return q;
    });
    mocks.createSupabaseAdminClient.mockReturnValue({ from, rpc: mocks.rpc });

    const response = await POST(request({ meetingId: 34, moduleId: 29, status: "active" }), context);
    expect(response.status).toBe(200);
    expect(mocks.rpc).toHaveBeenCalledWith("set_student_module_status", {
      p_student_id: studentId,
      p_module_id: 29,
      p_status: "active",
    });
  });
});
