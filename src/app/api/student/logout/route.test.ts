import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createSupabaseServerClient: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: mocks.createSupabaseServerClient,
}));

import { POST } from "./route";

function makeRequest(origin = "https://bits2bytes.vercel.app") {
  return new Request("https://bits2bytes.vercel.app/api/student/logout", {
    method: "POST",
    headers: { origin, "sec-fetch-site": "same-origin" },
  });
}

beforeEach(() => vi.clearAllMocks());
afterEach(() => vi.restoreAllMocks());

describe("POST /api/student/logout", () => {
  it("revokes only the current local session and returns no token data", async () => {
    const signOut = vi.fn().mockResolvedValue({ error: null });
    mocks.createSupabaseServerClient.mockResolvedValue({ auth: { signOut } });

    const response = await POST(makeRequest());
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({ success: true });
    expect(signOut).toHaveBeenCalledOnce();
    expect(signOut).toHaveBeenCalledWith({ scope: "local" });
    expect(JSON.stringify(body)).not.toMatch(/token|cookie|mpin/i);
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("rejects cross-origin requests before creating a Supabase client", async () => {
    const response = await POST(makeRequest("https://attacker.example"));

    expect(response.status).toBe(403);
    expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
  });

  it("returns a safe error when Supabase cannot revoke the session", async () => {
    const signOut = vi.fn().mockResolvedValue({ error: new Error("backend unavailable") });
    mocks.createSupabaseServerClient.mockResolvedValue({ auth: { signOut } });

    const response = await POST(makeRequest());

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      error: "Sesi belum dapat diakhiri. Silakan coba lagi.",
    });
  });

  it("does not expose internal errors when the server client throws", async () => {
    mocks.createSupabaseServerClient.mockRejectedValue(new Error("secret backend detail"));

    const response = await POST(makeRequest());

    expect(response.status).toBe(503);
    expect(JSON.stringify(await response.json())).not.toContain("secret backend detail");
  });
});
