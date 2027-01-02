import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ createSupabaseBrowserClient: vi.fn() }));
vi.mock("@/lib/supabase/browser", () => ({
  createSupabaseBrowserClient: mocks.createSupabaseBrowserClient,
}));

import { fetchWithAdminSessionRecovery } from "./admin-session-fetch";

describe("Admin session recovery for protected writes", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each(["POST", "PATCH"])("refreshes once and retries a %s request after a 401", async (method) => {
    const refreshSession = vi.fn().mockResolvedValue({
      data: { session: { access_token: "fresh-session" } },
      error: null,
    });
    mocks.createSupabaseBrowserClient.mockReturnValue({ auth: { refreshSession } });
    fetchMock
      .mockResolvedValueOnce(new Response("expired", { status: 401 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ success: true }), { status: 200 }));

    const init = { method, body: JSON.stringify({ title: "Kelas" }) };
    const response = await fetchWithAdminSessionRecovery("/api/admin/schedule", init);

    expect(response.status).toBe(200);
    expect(refreshSession).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenNthCalledWith(2, "/api/admin/schedule", init);
  });

  it("coalesces concurrent 401 responses into one refresh and retries each request once", async () => {
    let resolveRefresh!: (value: { data: { session: { access_token: string } }; error: null }) => void;
    const refreshResult = new Promise<{ data: { session: { access_token: string } }; error: null }>((resolve) => {
      resolveRefresh = resolve;
    });
    const refreshSession = vi.fn(() => refreshResult);
    mocks.createSupabaseBrowserClient.mockReturnValue({ auth: { refreshSession } });
    fetchMock
      .mockResolvedValueOnce(new Response("expired-a", { status: 401 }))
      .mockResolvedValueOnce(new Response("expired-b", { status: 401 }))
      .mockResolvedValueOnce(new Response("ok-a", { status: 200 }))
      .mockResolvedValueOnce(new Response("ok-b", { status: 200 }));

    const first = fetchWithAdminSessionRecovery("/api/admin/schedule", { method: "PATCH" });
    const second = fetchWithAdminSessionRecovery("/api/admin/schedule", { method: "POST" });
    await vi.waitFor(() => expect(refreshSession).toHaveBeenCalledOnce());
    resolveRefresh({ data: { session: { access_token: "fresh-session" } }, error: null });

    const responses = await Promise.all([first, second]);
    expect(responses.map((response) => response.status)).toEqual([200, 200]);
    expect(refreshSession).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledTimes(4);
  });

  it("does not refresh or retry a 403 response", async () => {
    const refreshSession = vi.fn();
    mocks.createSupabaseBrowserClient.mockReturnValue({ auth: { refreshSession } });
    fetchMock.mockResolvedValueOnce(new Response("forbidden", { status: 403 }));

    const response = await fetchWithAdminSessionRecovery("/api/admin/schedule", { method: "PATCH" });

    expect(response.status).toBe(403);
    expect(refreshSession).not.toHaveBeenCalled();
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("does not retry more than once when the retried request is still unauthorized", async () => {
    const refreshSession = vi.fn().mockResolvedValue({
      data: { session: { access_token: "fresh-session" } },
      error: null,
    });
    mocks.createSupabaseBrowserClient.mockReturnValue({ auth: { refreshSession } });
    fetchMock
      .mockResolvedValueOnce(new Response("expired", { status: 401 }))
      .mockResolvedValueOnce(new Response("still expired", { status: 401 }));

    const response = await fetchWithAdminSessionRecovery("/api/admin/schedule", { method: "PATCH" });

    expect(response.status).toBe(401);
    expect(refreshSession).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("keeps the original 401 when the refresh token is no longer valid", async () => {
    const refreshSession = vi.fn().mockResolvedValue({
      data: { session: null },
      error: new Error("refresh failed"),
    });
    mocks.createSupabaseBrowserClient.mockReturnValue({ auth: { refreshSession } });
    fetchMock.mockResolvedValueOnce(new Response("expired", { status: 401 }));

    const response = await fetchWithAdminSessionRecovery("/api/admin/schedule", { method: "DELETE" });

    expect(response.status).toBe(401);
    expect(refreshSession).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("reuses FormData upload fields when retrying after a 401", async () => {
    const refreshSession = vi.fn().mockResolvedValue({
      data: { session: { access_token: "fresh-session" } },
      error: null,
    });
    mocks.createSupabaseBrowserClient.mockReturnValue({ auth: { refreshSession } });
    fetchMock
      .mockResolvedValueOnce(new Response("expired", { status: 401 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ success: true }), { status: 200 }));

    const body = new FormData();
    body.set("signature", new Blob(["signature-bytes"], { type: "image/png" }), "signature.png");
    const init: RequestInit = { method: "POST", body };
    const response = await fetchWithAdminSessionRecovery("/api/admin/certificate-signature", init);

    expect(response.status).toBe(200);
    expect(refreshSession).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[0][1]?.body).toBe(body);
    expect(fetchMock.mock.calls[1][1]?.body).toBe(body);
    const uploaded = (fetchMock.mock.calls[1][1]?.body as FormData).get("signature") as File;
    expect(uploaded.name).toBe("signature.png");
    expect(uploaded.type).toBe("image/png");
    expect(await uploaded.text()).toBe("signature-bytes");
  });
});
