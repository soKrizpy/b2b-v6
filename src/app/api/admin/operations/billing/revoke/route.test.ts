import { beforeEach, describe, expect, it, vi } from "vitest";
const { requireAdmin, createSupabaseServerClient, rpc } = vi.hoisted(() => ({
  requireAdmin: vi.fn(), createSupabaseServerClient: vi.fn(), rpc: vi.fn(),
}));
vi.mock("@/lib/auth/require-admin", () => ({
  AuthorizationError: class extends Error { constructor(message: string, public status: 401 | 403) { super(message); } },
  requireAdmin,
}));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient }));
vi.mock("@/lib/security/request-origin", () => ({
  isSameOriginRequest: (request: Request) => request.headers.get("origin") === "https://preview.example",
}));
vi.mock("@/lib/security/read-json-body", () => ({
  readJsonBody: async (request: Request) => ({ ok: true, value: await request.json() }),
}));
import { POST } from "./route";
const id = "10000000-0000-4000-8000-000000000001";
const request = (origin = "https://preview.example") => new Request("https://preview.example/api/admin/operations/billing/revoke", {
  method: "POST", headers: { origin, "content-type": "application/json" }, body: JSON.stringify({ invoiceId: id }),
});
describe("invoice share revocation endpoint", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    requireAdmin.mockResolvedValue({});
    createSupabaseServerClient.mockResolvedValue({ rpc });
    rpc.mockResolvedValue({ data: { revoked: true }, error: null });
  });
  it("rejects cross-origin requests before calling the RPC", async () => {
    expect((await POST(request("https://evil.example"))).status).toBe(403);
    expect(rpc).not.toHaveBeenCalled();
  });
  it("requires Admin and calls the atomic revoke RPC", async () => {
    const response = await POST(request());
    expect(response.status).toBe(200);
    expect(rpc).toHaveBeenCalledWith("admin_revoke_invoice_share_link", { p_invoice_id: id });
    expect(await response.json()).toMatchObject({ success: true, revoked: true });
  });
  it("reports an already inactive link without treating it as an error", async () => {
    rpc.mockResolvedValueOnce({ data: { revoked: false }, error: null });
    expect(await (await POST(request())).json()).toMatchObject({ success: true, revoked: false });
  });
});
