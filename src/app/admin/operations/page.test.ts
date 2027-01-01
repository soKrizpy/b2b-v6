import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  getOperationsOverview: vi.fn(),
  redirect: vi.fn((path: string) => { throw new Error("REDIRECT:" + path); }),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireAdmin: mocks.requireAdmin };
});
vi.mock("@/lib/admin/operations-overview", () => ({ getOperationsOverview: mocks.getOperationsOverview }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("next/link", () => ({ default: "a" }));
vi.mock("@/components/session-logout-button", () => ({ default: () => null }));

import AdminOperationsPage from "./page";

const overview = {
  meetings: 542, scheduledMeetings: 4, completedMeetings: 500,
  attendanceRows: 540, activeTutors: 2, invoices: 27,
  draftInvoices: 2, issuedInvoices: 3, payments: 0,
  certificates: 2, invoiceItems: 43,
};

beforeEach(() => {
  vi.clearAllMocks();
  mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
  mocks.getOperationsOverview.mockResolvedValue(overview);
});

describe("Admin Operations authorization and overview", () => {
  it.each([401, 403])("redirects unauthorized status %i before loading operational data", async (status) => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Unauthorized", status as 401 | 403));
    await expect(AdminOperationsPage()).rejects.toThrow("REDIRECT:/admin/login");
    expect(mocks.getOperationsOverview).not.toHaveBeenCalled();
  });

  it("propagates authorization infrastructure failures", async () => {
    mocks.requireAdmin.mockRejectedValue(new Error("profile lookup failed"));
    await expect(AdminOperationsPage()).rejects.toThrow("profile lookup failed");
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("loads counts only after the Admin guard succeeds and exposes only one link per module", async () => {
    const page = await AdminOperationsPage();
    const html = renderToStaticMarkup(page);
    expect(html).toContain("542");
    expect(html).toContain("Tutor aktif");
    expect(html).toContain("<strong>2</strong>");
    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.getOperationsOverview).toHaveBeenCalledOnce();
    expect(page).toBeTruthy();
    const markup = JSON.stringify(page);
    expect(markup).not.toContain("admin-operations-tabs");
    expect(markup).not.toContain("admin-operations-module-action");
    expect(markup).not.toContain("Audit & Security");
    expect(markup).not.toContain('href="#');
    expect(markup).not.toContain("Data aktual");
    expect(markup).not.toContain("Catatan integritas data");
    for (const href of [
      "/admin/operations/meetings",
      "/admin/operations/assignments",
      "/admin/operations/billing",
      "/admin/operations/reports",
      "/admin/operations/certificates",
    ]) expect(markup).toContain(href);
  });
});
