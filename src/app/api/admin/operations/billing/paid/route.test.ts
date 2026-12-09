import { beforeEach, describe, expect, it, vi } from "vitest";
const { requireAdmin, createSupabaseServerClient, rpc } = vi.hoisted(() => ({ requireAdmin: vi.fn(), createSupabaseServerClient: vi.fn(), rpc: vi.fn() }));
vi.mock("@/lib/auth/require-admin", () => ({ AuthorizationError: class extends Error { constructor(message: string, public status: 401 | 403) { super(message); } }, requireAdmin }));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient }));
vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: (request: Request) => request.headers.get("origin") === "https://preview.example" }));
vi.mock("@/lib/security/read-json-body", () => ({ readJsonBody: async (request: Request) => ({ ok: true, value: await request.json() }) }));
import { POST } from "./route";
const id = "10000000-0000-4000-8000-000000000001";
const request = () => new Request("https://preview.example/api/admin/operations/billing/paid", { method: "POST", headers: { origin: "https://preview.example", "content-type": "application/json" }, body: JSON.stringify({ invoiceId: id }) });
describe("manual invoice paid endpoint", () => {
 beforeEach(() => { vi.clearAllMocks(); requireAdmin.mockResolvedValue({}); createSupabaseServerClient.mockResolvedValue({ rpc }); rpc.mockResolvedValue({ data: { status: "paid" }, error: null }); });
 it("requires Admin before marking paid", async () => { expect((await POST(request())).status).toBe(200); expect(rpc).toHaveBeenCalledWith("admin_mark_invoice_paid", { p_invoice_id: id }); });
 it("rejects a draft or unsent invoice", async () => { rpc.mockResolvedValueOnce({ data: null, error: { code: "55000" } }); expect((await POST(request())).status).toBe(409); });
});
