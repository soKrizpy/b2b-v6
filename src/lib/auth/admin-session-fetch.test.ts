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

  it("refreshes once and retries the original request after a 401", async () => {
    const refreshSession = vi.fn().mockResolvedValue({
      data: { session: { access_token: "fresh-session" } },
      error: null,
    });
    mocks.createSupabaseBrowserClient.mockReturnValue({ auth: { refreshSession } });
    fetchMock
      .mockResolvedValueOnce(new Response("expired", { status: 401 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ success: true }), { status: 200 }));

    const response = await fetchWithAdminSessionRecovery("/api/admin/schedule", {
      method: "POST",
      body: JSON.stringify({ title: "Kelas" }),
    });

    expect(response.status).toBe(200);
    expect(refreshSession).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenNthCalledWith(2, "/api/admin/schedule", {
      method: "POST",
      body: JSON.stringify({ title: "Kelas" }),
    });
  });

  it("does not refresh or retry a non-authentication response", async () => {
    const refreshSession = vi.fn();
    mocks.createSupabaseBrowserClient.mockReturnValue({ auth: { refreshSession } });
    fetchMock.mockResolvedValueOnce(new Response("forbidden", { status: 403 }));

    const response = await fetchWithAdminSessionRecovery("/api/admin/schedule", { method: "PATCH" });

    expect(response.status).toBe(403);
    expect(refreshSession).not.toHaveBeenCalled();
    expect(fetchMock).toHaveBeenCalledOnce();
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
});
