import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const mocks = vi.hoisted(() => ({
  createServerClient: vi.fn(),
}));

vi.mock("@supabase/ssr", () => ({
  createServerClient: mocks.createServerClient,
}));

import { config, middleware } from "./middleware";

const authCookie = "sb-enfqoofluceqrlcjemfu-auth-token";

beforeEach(() => {
  vi.clearAllMocks();
  process.env.NEXT_PUBLIC_SUPABASE_URL = "https://enfqoofluceqrlcjemfu.supabase.co";
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "test-publishable-key";
  delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
});

describe("protected-route Supabase session refresh middleware", () => {
  it("refreshes the session and copies updated cookies to request and response", async () => {
    mocks.createServerClient.mockImplementation(
      (_url: string, _key: string, options: {
        cookies: {
          setAll: (
            values: Array<{ name: string; value: string; options?: Record<string, unknown> }>,
            cacheHeaders: Record<string, string>,
          ) => void;
        };
      }) => ({
        auth: {
          getUser: vi.fn(async () => {
            options.cookies.setAll([{
              name: authCookie,
              value: "refreshed-session",
              options: { httpOnly: true, path: "/" },
            }], {
              "Cache-Control": "private, no-store",
              Expires: "0",
              Pragma: "no-cache",
            });
            return { data: { user: { id: "admin-1" } }, error: null };
          }),
        },
      }),
    );

    const request = new NextRequest("https://bits2bytes.example/admin/students");
    request.cookies.set(authCookie, "expired-session");

    const response = await middleware(request);

    expect(mocks.createServerClient).toHaveBeenCalledOnce();
    expect(request.cookies.get(authCookie)?.value).toBe("refreshed-session");
    expect(response.cookies.get(authCookie)?.value).toBe("refreshed-session");
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    expect(response.headers.get("Pragma")).toBe("no-cache");
  });

  it("skips the Supabase network call when no session cookie exists", async () => {
    const response = await middleware(
      new NextRequest("https://bits2bytes.example/admin/students"),
    );

    expect(mocks.createServerClient).not.toHaveBeenCalled();
    expect(response.status).toBe(200);
  });

  it("skips Auth refresh for pure page prefetch requests", async () => {
    const request = new NextRequest("https://bits2bytes.example/admin/students", {
      headers: { "next-router-prefetch": "1" },
    });
    request.cookies.set(authCookie, "existing-session");
    const response = await middleware(request);
    expect(mocks.createServerClient).not.toHaveBeenCalled();
    expect(response.status).toBe(200);
  });

  it("still validates protected API requests even when marked as prefetch", async () => {
    const getUser = vi.fn().mockResolvedValue({
      data: { user: { id: "admin-1" } }, error: null,
    });
    mocks.createServerClient.mockReturnValue({ auth: { getUser } });
    const request = new NextRequest("https://bits2bytes.example/api/admin/students", {
      headers: { purpose: "prefetch", "next-router-prefetch": "1" },
    });
    request.cookies.set(authCookie, "existing-session");
    const response = await middleware(request);
    expect(mocks.createServerClient).toHaveBeenCalledOnce();
    expect(getUser).toHaveBeenCalledOnce();
    expect(response.status).toBe(200);
  });

  it("does not refresh sessions on public login pages", async () => {
    const request = new NextRequest("https://bits2bytes.example/admin/login");
    request.cookies.set(authCookie, "existing-session");

    const response = await middleware(request);

    expect(mocks.createServerClient).not.toHaveBeenCalled();
    expect(response.status).toBe(200);
  });

  it("recognizes chunked Supabase session cookies and validates the session", async () => {
    const getUser = vi.fn().mockResolvedValue({
      data: { user: { id: "student-1" } },
      error: null,
    });
    mocks.createServerClient.mockReturnValue({ auth: { getUser } });

    const request = new NextRequest("https://bits2bytes.example/student/lessons");
    request.cookies.set(`${authCookie}.0`, "chunked-session-part");

    const response = await middleware(request);

    expect(mocks.createServerClient).toHaveBeenCalledOnce();
    expect(getUser).toHaveBeenCalledOnce();
    expect(response.status).toBe(200);
  });

  it("includes protected Admin, Tutor, and Student API routes in the refresh matcher", async () => {
    expect(config.matcher).toContain("/api/admin/:path*");
    expect(config.matcher).toContain("/api/tutor/:path*");
    expect(config.matcher).toContain("/api/student/:path*");
  });

  it("rejects an unapproved Supabase project URL before creating an Auth client", async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://another-project.supabase.co";
    const request = new NextRequest("https://bits2bytes.example/tutor/reports");
    request.cookies.set(authCookie, "existing-session");

    await expect(middleware(request)).rejects.toThrow(
      "Supabase URL does not match the approved Bits2Bytes project.",
    );
    expect(mocks.createServerClient).not.toHaveBeenCalled();
  });

});