import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  getAdminScheduleCalendar: vi.fn(),
  getAdminIncompleteSessionReportCount: vi.fn(),
  countAdminStudents: vi.fn(),
  getAdminOverviewSummary: vi.fn(),
  redirect: vi.fn((path: string) => { throw new Error("REDIRECT:" + path); }),
}));
vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireAdmin: mocks.requireAdmin };
});
vi.mock("@/lib/admin/schedule-calendar", () => ({
  getAdminScheduleCalendar: mocks.getAdminScheduleCalendar,
  getAdminIncompleteSessionReportCount: mocks.getAdminIncompleteSessionReportCount,
}));
vi.mock("@/lib/admin/list-students", () => ({ countAdminStudents: mocks.countAdminStudents }));
vi.mock("@/lib/admin/overview-summary", () => ({ getAdminOverviewSummary: mocks.getAdminOverviewSummary }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("next/link", () => ({ default: "a" }));

import AdminOverviewPage from "./page";

const defaultSearchParams = { searchParams: Promise.resolve({}) };
const today = () => new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit",
}).format(new Date());

function containsComponent(node: unknown, componentName: string): boolean {
  if (Array.isArray(node)) return node.some((child) => containsComponent(child, componentName));
  if (!node || typeof node !== "object") return false;
  const element = node as { type?: unknown; props?: Record<string, unknown> };
  if (typeof element.type === "function" && element.type.name === componentName) return true;
  return element.props ? Object.values(element.props).some((child) => containsComponent(child, componentName)) : false;
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
  mocks.getAdminScheduleCalendar.mockResolvedValue({ events: [], tutors: [], students: [], topics: [] });
  mocks.getAdminIncompleteSessionReportCount.mockResolvedValue(3);
  mocks.countAdminStudents.mockResolvedValue(12);
  mocks.getAdminOverviewSummary.mockResolvedValue({
    weeklySessions: 7,
    unpaidInvoices: 3,
    monthlyPendingReports: 4,
  });
});

describe("Admin default Overview", () => {
  it.each([401, 403])("redirects unauthorized status %i before loading overview data", async (status) => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Unauthorized", status as 401 | 403));
    await expect(AdminOverviewPage(defaultSearchParams)).rejects.toThrow("REDIRECT:/admin/login");
    expect(mocks.getAdminScheduleCalendar).not.toHaveBeenCalled();
    expect(mocks.getAdminIncompleteSessionReportCount).not.toHaveBeenCalled();
    expect(mocks.countAdminStudents).not.toHaveBeenCalled();
    expect(mocks.getAdminOverviewSummary).not.toHaveBeenCalled();
  });

  it("shows separate monthly and per-session report metrics with an explicit default seven-day range", async () => {
    const page = await AdminOverviewPage(defaultSearchParams);
    const rendered = JSON.stringify(page);
    expect(rendered).toContain("Siswa aktif");
    expect(rendered).toContain("12");
    expect(rendered).toContain("Sesi minggu ini");
    expect(rendered).toContain("7");
    expect(rendered).toContain("Tagihan belum lunas");
    expect(rendered).toContain("3");
    expect(rendered).toContain("Laporan bulanan tertunda");
    expect(rendered).toContain("Tinjau laporan bulanan");
    expect(rendered).toContain("Sesi belum dilaporkan · 7 hari terakhir");
    expect(rendered).toContain("Rentang sesi belum dilaporkan");
    expect(rendered).toContain("7 hari terakhir");
    expect(rendered).toContain("30 hari terakhir");
    expect(rendered).toContain("Bulan ini");
    expect(rendered).toContain("Semua riwayat");
    expect(mocks.getAdminScheduleCalendar).toHaveBeenCalledWith(today().slice(0, 7));
    expect(mocks.getAdminIncompleteSessionReportCount).toHaveBeenCalledWith(expect.any(Date), "7d");
    expect(mocks.countAdminStudents).toHaveBeenCalledOnce();
    expect(mocks.getAdminOverviewSummary).toHaveBeenCalledOnce();
  });

  it("uses the selected all-history range and labels it as historical total", async () => {
    const page = await AdminOverviewPage({ searchParams: Promise.resolve({ reportRange: "all" }) });
    const rendered = JSON.stringify(page);
    expect(rendered).toContain("Sesi belum dilaporkan · total historis");
    expect(mocks.getAdminIncompleteSessionReportCount).toHaveBeenCalledWith(expect.any(Date), "all");
  });

  it("renders today's class data, Tutor, and students without quick navigation", async () => {
    mocks.getAdminScheduleCalendar.mockResolvedValue({
      events: [{
        id: 42, title: "Scratch Class", meetingDate: today() + "T12:00:00+07:00",
        durationMinutes: 60, teacherId: "teacher-1", tutorName: "Rifki",
        studentIds: ["student-1"], studentNames: ["Joni"], topicId: 9,
        topicTitle: "Gerak dan Suara", linkUrl: "https://meet.google.com/example",
        status: "scheduled", version: 1, hasAttendance: true, reportStatusVisible: true, studentReportStatuses: [{ studentId: "student-1", studentName: "Joni", status: "missing" }],
      }],
      tutors: [], students: [], topics: [],
    });
    const page = await AdminOverviewPage(defaultSearchParams);
    const rendered = JSON.stringify(page);
    expect(rendered).toContain("Scratch Class");
    expect(rendered).toContain("Rifki");
    expect(rendered).toContain("Joni");
    expect(rendered).toContain("Gerak dan Suara");
    expect(rendered).toContain("studentReportStatuses");
    expect(rendered).toContain('"status":"missing"');
    expect(rendered).toContain("reportStatusVisible");
    expect(containsComponent(page, "OverviewMeetingActions")).toBe(true);
    expect(rendered).not.toContain("NAVIGASI CEPAT");
    expect(rendered).not.toContain("Aksi cepat");
    expect(rendered).not.toContain("Semua jadwal");
  });

  it("filters out classes that are not scheduled for today", async () => {
    mocks.getAdminScheduleCalendar.mockResolvedValue({
      events: [{
        id: 43, title: "Besok", meetingDate: "2099-12-11T12:00:00+07:00",
        durationMinutes: 60, teacherId: null, tutorName: "Belum ditentukan",
        studentIds: [], studentNames: [], topicId: null, topicTitle: null,
        linkUrl: null, status: "scheduled", version: 1, hasAttendance: false,
      }],
      tutors: [], students: [], topics: [],
    });
    const page = await AdminOverviewPage(defaultSearchParams);
    expect(JSON.stringify(page)).not.toContain("Besok");
    expect(JSON.stringify(page)).toContain("Belum ada kelas yang dijadwalkan hari ini.");
  });

  it("propagates authorization infrastructure failures", async () => {
    mocks.requireAdmin.mockRejectedValue(new Error("profile lookup failed"));
    await expect(AdminOverviewPage(defaultSearchParams)).rejects.toThrow("profile lookup failed");
  });
});
