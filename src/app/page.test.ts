import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";
import { SupabaseConfigError } from "@/lib/supabase/config";

const mocks = vi.hoisted(() => ({
  requireStaff: vi.fn(),
  requireStudent: vi.fn(),
  redirect: vi.fn((path: string) => {
    throw new Error("REDIRECT:" + path);
  }),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return {
    ...actual,
    requireStaff: mocks.requireStaff,
    requireStudent: mocks.requireStudent,
  };
});
vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
  useRouter: () => ({ replace: vi.fn(), refresh: vi.fn() }),
}));
vi.mock("@/styles/v6-tokens.css", () => ({}));

import HomePage from "./page";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("Unified login entry /", () => {
  it("redirects an authenticated admin to /admin", async () => {
    mocks.requireStaff.mockResolvedValue({
      user: { id: "admin-1" },
      profile: { role: "admin", full_name: "Admin" },
    });

    await expect(HomePage({ searchParams: Promise.resolve({}) })).rejects.toThrow("REDIRECT:/admin");
    expect(mocks.requireStudent).not.toHaveBeenCalled();
  });

  it("redirects an authenticated teacher to /tutor", async () => {
    mocks.requireStaff.mockResolvedValue({
      user: { id: "tutor-1" },
      profile: { role: "teacher", full_name: "Tutor" },
    });

    await expect(HomePage({ searchParams: Promise.resolve({}) })).rejects.toThrow("REDIRECT:/tutor");
    expect(mocks.requireStudent).not.toHaveBeenCalled();
  });

  it("redirects an authenticated student to /student", async () => {
    mocks.requireStaff.mockRejectedValue(new AuthorizationError("Staff account required.", 403));
    mocks.requireStudent.mockResolvedValue({
      user: { id: "student-1" },
      profile: { role: "student", full_name: "Siswa" },
    });

    await expect(HomePage({ searchParams: Promise.resolve({}) })).rejects.toThrow("REDIRECT:/student");
  });

  it("redirects an authenticated user without a recognized role to /akses-ditolak", async () => {
    mocks.requireStaff.mockRejectedValue(new AuthorizationError("Staff account required.", 403));
    mocks.requireStudent.mockRejectedValue(new AuthorizationError("Student role required.", 403));

    await expect(HomePage({ searchParams: Promise.resolve({}) })).rejects.toThrow("REDIRECT:/akses-ditolak");
  });

  it("shows Siswa and Tutor login tabs when unauthenticated", async () => {
    mocks.requireStaff.mockRejectedValue(new AuthorizationError("Authentication required.", 401));

    const element = await HomePage({ searchParams: Promise.resolve({}) });
    const html = renderToStaticMarkup(element);

    expect(html).toContain("Siswa");
    expect(html).toContain("Tutor");
    expect(html).toContain("Masuk sebagai Siswa");
    expect(mocks.requireStudent).not.toHaveBeenCalled();
  });

  it("activates the Tutor tab when ?tab=staff is requested while unauthenticated", async () => {
    mocks.requireStaff.mockRejectedValue(new AuthorizationError("Authentication required.", 401));

    const element = await HomePage({ searchParams: Promise.resolve({ tab: "staff" }) });
    const html = renderToStaticMarkup(element);

    expect(html).toContain("Masuk sebagai Tutor");
  });

  it("propagates infrastructure errors instead of rendering login silently", async () => {
    mocks.requireStaff.mockRejectedValue(new Error("database unavailable"));

    await expect(HomePage({ searchParams: Promise.resolve({}) })).rejects.toThrow("database unavailable");
  });

  it("renders login tabs with a generic Indonesian notice when Supabase public config is missing", async () => {
    mocks.requireStaff.mockRejectedValue(
      new SupabaseConfigError("Supabase public connection is not configured.", "MISSING_CONFIG"),
    );

    const element = await HomePage({ searchParams: Promise.resolve({}) });
    const html = renderToStaticMarkup(element);

    expect(html).toContain("Siswa");
    expect(html).toContain("Layanan belum siap digunakan. Silakan hubungi admin.");
    expect(html).not.toContain("NEXT_PUBLIC_SUPABASE_URL");
  });

  it("renders login tabs with a generic notice when Supabase project URL is invalid", async () => {
    mocks.requireStaff.mockRejectedValue(
      new SupabaseConfigError("Supabase project URL is invalid.", "INVALID_URL"),
    );

    const element = await HomePage({ searchParams: Promise.resolve({ tab: "staff" }) });
    const html = renderToStaticMarkup(element);

    expect(html).toContain("Masuk sebagai Tutor");
    expect(html).toContain("Layanan belum siap digunakan. Silakan hubungi admin.");
    expect(html).not.toContain("NEXT_PUBLIC_SUPABASE_URL");
  });
});
