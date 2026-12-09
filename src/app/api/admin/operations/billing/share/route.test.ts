import { beforeEach, describe, expect, it, vi } from "vitest";
const { requireAdmin, createSupabaseServerClient, rpc, createToken } = vi.hoisted(() => ({ requireAdmin: vi.fn(), createSupabaseServerClient: vi.fn(), rpc: vi.fn(), createToken: vi.fn() }));
vi.mock("@/lib/auth/require-admin", () => ({ AuthorizationError: class extends Error { constructor(message: string, public status: 401 | 403) { super(message); } }, requireAdmin }));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient }));
vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: (request: Request) => request.headers.get("origin") === "https://preview.example" }));
vi.mock("@/lib/security/read-json-body", () => ({ readJsonBody: async (request: Request) => ({ ok: true, value: await request.json() }) }));
vi.mock("@/lib/billing/invoice-share-token", () => ({ createInvoiceShareToken: createToken, hashInvoiceShareToken: (token: string) => "hashed-" + token }));
import { POST } from "./route";
const id = "10000000-0000-4000-8000-000000000001";
const request = (origin = "https://preview.example") => new Request("https://preview.example/api/admin/operations/billing/share", { method: "POST", headers: { origin, "content-type": "application/json" }, body: JSON.stringify({ invoiceId: id }) });
describe("invoice share endpoint", () => {
 beforeEach(() => { vi.clearAllMocks(); requireAdmin.mockResolvedValue({}); createSupabaseServerClient.mockResolvedValue({ rpc }); rpc.mockResolvedValue({ data: { id, status: "sent" }, error: null }); createToken.mockReturnValue("signed-token"); });
 it("requires same origin", async () => { expect((await POST(request("https://evil.example"))).status).toBe(403); expect(rpc).not.toHaveBeenCalled(); });
 it("requires Admin and published report through the atomic issue RPC", async () => { const response = await POST(request()); expect(response.status).toBe(200); expect(rpc).toHaveBeenCalledWith("admin_issue_invoice_share_link", { p_invoice_id: id, p_token_hash: "hashed-signed-token", p_expires_at: expect.any(String) }); expect((await response.json()).url).toBe("https://preview.example/share/monthly/signed-token"); });
 it("does not create a link until the monthly report is published", async () => { rpc.mockResolvedValueOnce({ data: null, error: { code: "55000" } }); expect((await POST(request())).status).toBe(409); });
});
