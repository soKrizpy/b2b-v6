import { describe, expect, it } from "vitest";
import { parseMonthlyReportInput } from "@/lib/admin/monthly-report-validation";
const base = {
  studentId: "10000000-0000-4000-8000-000000000001", monthYear: "2026-12",
  summary: "Siswa menunjukkan perkembangan yang konsisten selama sesi belajar bulan ini.",
  strengths: "Aktif mencoba dan berani memperbaiki kesalahan.",
  nextGoals: "Berlatih menyusun urutan blok dengan lebih mandiri.", rating: "Baik", action: "publish",
};
describe("monthly report input validation", () => {
  it("accepts a complete publish payload", () => expect(parseMonthlyReportInput(base)?.action).toBe("publish"));
  it("rejects publication with incomplete narrative", () => expect(parseMonthlyReportInput({ ...base, summary: "Singkat" })).toBeNull());
  it("allows a partial draft", () => expect(parseMonthlyReportInput({ ...base, summary: "", strengths: "", nextGoals: "", rating: null, action: "draft" })).not.toBeNull());
  it("rejects invalid ratings and periods", () => {
    expect(parseMonthlyReportInput({ ...base, rating: "Tidak valid" })).toBeNull();
    expect(parseMonthlyReportInput({ ...base, monthYear: "2026-13" })).toBeNull();
  });
  it("rejects unknown actions instead of treating them as drafts", () => {
    expect(parseMonthlyReportInput({ ...base, action: "approve" })).toBeNull();
  });
});
