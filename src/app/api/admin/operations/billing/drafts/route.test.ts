import { beforeEach, describe, expect, it, vi } from "vitest";
const { requireAdmin, createSupabaseServerClient, rpc } = vi.hoisted(() => ({ requireAdmin: vi.fn(), createSupabaseServerClient: vi.fn(), rpc: vi.fn() }));
vi.mock("@/lib/auth/require-admin", () => ({ AuthorizationError: class extends Error { constructor(message: string, public status: 401 | 403) { super(message); } }, requireAdmin }));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient }));
vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: (request: Request) => request.headers.get("origin") === "https://preview.example" }));
vi.mock("@/lib/security/read-json-body", () => ({ readJsonBody: async (request: Request) => ({ ok: true, value: await request.json() }) }));
import { POST } from "./route";
const request = (body: unknown, origin = "https://preview.example") => new Request("https://preview.example/api/admin/operations/billing/drafts", {
  method: "POST", headers: { origin, "content-type": "application/json" }, body: JSON.stringify(body),
});
describe("monthly draft invoice endpoint", () => {
  beforeEach(() => { vi.clearAllMocks(); requireAdmin.mockResolvedValue({ user: { id: "admin-id" } }); createSupabaseServerClient.mockResolvedValue({ rpc }); rpc.mockResolvedValue({ data: { generated: 2, skipped_existing: 1 }, error: null }); });
  it("requires same-origin metadata", async () => { const response = await POST(request({ monthYear: "2026-11" }, "https://evil.example")); expect(response.status).toBe(403); expect(requireAdmin).not.toHaveBeenCalled(); });
  it("validates YYYY-MM period", async () => { const response = await POST(request({ monthYear: "2026-13" })); expect(response.status).toBe(400); expect(requireAdmin).not.toHaveBeenCalled(); });
  it("requires Admin before invoking atomic RPC", async () => { const response = await POST(request({ monthYear: "2026-11" })); expect(response.status).toBe(200); expect(rpc).toHaveBeenCalledWith("admin_generate_monthly_draft_invoices", { p_month_year: "2026-11" }); });
  it("does not expose partial writes when RPC fails", async () => { rpc.mockResolvedValueOnce({ data: null, error: { code: "XX000" } }); const response = await POST(request({ monthYear: "2026-11" })); expect(response.status).toBe(503); expect(await response.json()).toMatchObject({ error: expect.stringContaining("Tidak ada perubahan parsial") }); });
  it("rejects non-admin", async () => { const { AuthorizationError } = await import("@/lib/auth/require-admin"); requireAdmin.mockRejectedValueOnce(new AuthorizationError("denied", 403)); const response = await POST(request({ monthYear: "2026-11" })); expect(response.status).toBe(403); expect(rpc).not.toHaveBeenCalled(); });
});
