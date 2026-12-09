import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  getAdminCertificates: vi.fn(),
  redirect: vi.fn((path: string) => { throw new Error("REDIRECT:" + path); }),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireAdmin: mocks.requireAdmin };
});
vi.mock("@/lib/admin/certificates", () => ({ getAdminCertificates: mocks.getAdminCertificates }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("next/link", () => ({ default: "a" }));
vi.mock("@/components/session-logout-button", () => ({ default: () => null }));

import AdminCertificatesPage from "./page";

beforeEach(() => {
  vi.clearAllMocks();
  mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
  mocks.getAdminCertificates.mockResolvedValue([]);
});

describe("Admin Certificates authorization", () => {
  it.each([401, 403])("redirects unauthorized status %i before reading certificates", async (status) => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Unauthorized", status as 401 | 403));
    await expect(AdminCertificatesPage()).rejects.toThrow("REDIRECT:/admin/login");
    expect(mocks.getAdminCertificates).not.toHaveBeenCalled();
  });

  it("propagates authorization infrastructure failures", async () => {
    mocks.requireAdmin.mockRejectedValue(new Error("profile lookup failed"));
    await expect(AdminCertificatesPage()).rejects.toThrow("profile lookup failed");
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("loads the certificate list only after the Admin guard succeeds", async () => {
    await AdminCertificatesPage();
    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.getAdminCertificates).toHaveBeenCalledOnce();
  });
});
