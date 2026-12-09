import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  listAdminMeetings: vi.fn(),
  countAdminStudents: vi.fn(),
  getAdminOverviewSummary: vi.fn(),
  redirect: vi.fn((path: string) => { throw new Error("REDIRECT:" + path); }),
}));
vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireAdmin: mocks.requireAdmin };
});
vi.mock("@/lib/admin/meeting-list", () => ({ listAdminMeetings: mocks.listAdminMeetings }));
vi.mock("@/lib/admin/list-students", () => ({ countAdminStudents: mocks.countAdminStudents }));
vi.mock("@/lib/admin/overview-summary", () => ({ getAdminOverviewSummary: mocks.getAdminOverviewSummary }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("next/link", () => ({ default: "a" }));

import AdminOverviewPage from "./page";

beforeEach(() => {
  vi.clearAllMocks();
  mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
  mocks.listAdminMeetings.mockResolvedValue({ meetings: [], total: 0, page: 1, pageSize: 20 });
  mocks.countAdminStudents.mockResolvedValue(12);
  mocks.getAdminOverviewSummary.mockResolvedValue({
    weeklySessions: 7,
    unpaidInvoices: 3,
    incompleteReports: 4,
  });
});

describe("Admin default Overview", () => {
  it.each([401, 403])("redirects unauthorized status %i before loading overview data", async (status) => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Unauthorized", status as 401 | 403));
    await expect(AdminOverviewPage()).rejects.toThrow("REDIRECT:/admin/login");
    expect(mocks.listAdminMeetings).not.toHaveBeenCalled();
    expect(mocks.countAdminStudents).not.toHaveBeenCalled();
    expect(mocks.getAdminOverviewSummary).not.toHaveBeenCalled();
  });
  it("shows all four key summary cards and the empty state when there are no classes today", async () => {
    const page = await AdminOverviewPage();
    const rendered = JSON.stringify(page);
    expect(rendered).toContain("Siswa aktif");
    expect(rendered).toContain("12");
    expect(rendered).toContain("Sesi minggu ini");
    expect(rendered).toContain("7");
    expect(rendered).toContain("Invoice belum lunas");
    expect(rendered).toContain("3");
    expect(rendered).toContain("Laporan belum selesai");
    expect(rendered).toContain("4");
    expect(rendered).toContain("Kelas hari ini");
    expect(rendered).toContain("Tidak ada kelas hari ini.");
    expect(mocks.listAdminMeetings).toHaveBeenCalledWith(expect.objectContaining({ page: 1 }));
    expect(mocks.countAdminStudents).toHaveBeenCalledOnce();
    expect(mocks.getAdminOverviewSummary).toHaveBeenCalledOnce();
  });
  it("renders only today's class data with Tutor and student names", async () => {
    mocks.listAdminMeetings.mockResolvedValue({
      meetings: [{ id: 42, title: "Scratch Class", meetingDate: "2026-12-06T03:00:00Z", completionStatus: "scheduled", durationMinutes: 60, version: 1, tutorName: "Rifki", students: [{ id: "student-1", meetingStudentId: 3, name: "Joni", attendanceStatus: "", attendanceRecordedAt: null }] }],
      total: 1, page: 1, pageSize: 20,
    });
    const page = await AdminOverviewPage();
    const rendered = JSON.stringify(page);
    expect(rendered).toContain("Scratch Class");
    expect(rendered).toContain("Rifki");
    expect(rendered).toContain("Joni");
    expect(rendered).not.toContain("Semua jadwal");
  });
  it("propagates authorization infrastructure failures", async () => {
    mocks.requireAdmin.mockRejectedValue(new Error("profile lookup failed"));
    await expect(AdminOverviewPage()).rejects.toThrow("profile lookup failed");
  });
});
