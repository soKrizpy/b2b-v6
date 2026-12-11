import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireAdmin: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
}));

vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireAdmin: mocks.requireAdmin,
  AuthorizationError: class AuthorizationError extends Error { status = 403; },
}));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));

const studentId = "10000000-0000-4000-8000-000000000001";
const context = { params: Promise.resolve({ studentId }) };
const request = (body: unknown) => new Request(`https://preview.example.test/api/admin/students/${studentId}`, {
  method: "POST",
  headers: { origin: "https://preview.example.test", "content-type": "application/json" },
  body: JSON.stringify(body),
});

describe("POST /api/admin/students/[studentId]", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
  });

  it("accepts numeric moduleId as well as string moduleId", async () => {
    const upsert = vi.fn().mockResolvedValue({ error: null });
    const from = vi.fn((table: string) => {
      if (table === "profiles") {
        const q: Record<string, unknown> = {
          select: () => q, eq: () => q,
          maybeSingle: vi.fn().mockResolvedValue({ data: { id: studentId, role: "student" }, error: null }),
        };
        return q;
      }
      if (table === "modules") {
        const q: Record<string, unknown> = {
          select: () => q, eq: () => q,
          maybeSingle: vi.fn().mockResolvedValue({ data: { id: 29 }, error: null }),
        };
        return q;
      }
      return { upsert };
    });
    mocks.createSupabaseAdminClient.mockReturnValue({ from });

    const response = await POST(request({ moduleId: 29, status: "active" }), context);
    expect(response.status).toBe(200);
    expect(upsert).toHaveBeenCalledWith(
      { student_id: studentId, module_id: 29, status: "active" },
      { onConflict: "student_id,module_id" },
    );
  });
});
