import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  listAdminMeetings: vi.fn(),
  redirect: vi.fn((path: string) => { throw new Error("REDIRECT:" + path); }),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireAdmin: mocks.requireAdmin };
});
vi.mock("@/lib/admin/meeting-list", () => ({ listAdminMeetings: mocks.listAdminMeetings }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("next/link", () => ({ default: "a" }));
vi.mock("@/components/session-logout-button", () => ({ default: () => null }));

import AdminMeetingsPage from "./page";

const searchParams = Promise.resolve({});

beforeEach(() => {
  vi.clearAllMocks();
  mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
  mocks.listAdminMeetings.mockResolvedValue({ meetings: [], total: 0, page: 1, pageSize: 20 });
});

describe("Admin Meeting Operations authorization", () => {
  it.each([401, 403])("redirects unauthorized status %i before loading meeting data", async (status) => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Unauthorized", status as 401 | 403));
    await expect(AdminMeetingsPage({ searchParams })).rejects.toThrow("REDIRECT:/admin/login");
    expect(mocks.listAdminMeetings).not.toHaveBeenCalled();
  });

  it("does not turn infrastructure failures into login redirects", async () => {
    mocks.requireAdmin.mockRejectedValue(new Error("profile lookup failed"));
    await expect(AdminMeetingsPage({ searchParams })).rejects.toThrow("profile lookup failed");
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("provides a return path to the Operations overview and a dedicated filter layout", async () => {
    const page = await AdminMeetingsPage({ searchParams });
    const html = renderToStaticMarkup(page);
    expect(html).toContain("Kembali ke Operasional");
    expect(html).toContain("admin-meeting-filters");
    expect(html).toContain("admin-meeting-filter-actions");
  });

  it("loads meeting records only after Admin authorization", async () => {
    mocks.listAdminMeetings.mockResolvedValue({
      meetings: [{
        id: 10, title: "Session", meetingDate: "2026-12-04T10:00:00Z",
        completionStatus: "scheduled", durationMinutes: 60, version: 1,
        tutorName: "Tutor", students: [{ id: "student-1", meetingStudentId: 22, name: "Student", attendanceStatus: "absen", attendanceRecordedAt: null }],
      }],
      total: 1, page: 1, pageSize: 20,
    });
    await expect(AdminMeetingsPage({ searchParams })).resolves.toBeTruthy();
    expect(mocks.listAdminMeetings).toHaveBeenCalledOnce();
  });
});
