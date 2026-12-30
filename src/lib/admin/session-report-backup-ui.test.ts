import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

describe("submitted session report UI", () => {
  it("replaces Tutor dashboard report actions with the submitted label", () => {
    const page = source("src/app/tutor/page.tsx");
    expect(page).toContain('student.reportStatus === "submitted" ? (');
    expect(page).toContain("Laporan terkirim");
    expect(page).toContain('student.reportStatus === "draft" ? "Lanjutkan Laporan" : "Isi Laporan"');
  });

  it("replaces Admin overview and schedule backup actions after submission", () => {
    const overview = source("src/app/admin/overview-meeting-actions.tsx");
    const schedule = source("src/app/admin/schedule/schedule-calendar.tsx");
    expect(overview).toContain('student.status === "submitted" ? "Laporan terkirim"');
    expect(overview).toContain("Isi Laporan (Backup)");
    expect(schedule).toContain('student.status === "submitted" ? "Laporan terkirim"');
    expect(schedule).toContain("Isi Laporan (Backup)");
  });

  it("shows the disabled Tutor submission explanation and locks a submitted form", () => {
    const form = source("src/app/tutor/reports/[meetingId]/[studentId]/report-form.tsx");
    expect(form).toContain("Lengkapi 5 bintang dan Catatan Tutor untuk mengirim.");
    expect(form).toContain('status === "submitted"');
  });

  it("keeps Admin and Tutor authorization guards isolated", () => {
    const adminRoute = source("src/app/api/admin/session-reports/[meetingId]/[studentId]/backup/route.ts");
    const tutorRoute = source("src/app/api/tutor/reports/[meetingId]/[studentId]/submit/route.ts");
    expect(adminRoute).toContain("requireAdmin()");
    expect(adminRoute).not.toContain("requireTeacher()");
    expect(tutorRoute).toContain("requireTeacher()");
    expect(tutorRoute).not.toContain("requireAdmin()");
  });
});
