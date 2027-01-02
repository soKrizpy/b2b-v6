"use client";


import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import { useState } from "react";
import type { MonthlyReportStudent } from "@/lib/admin/monthly-reports";
import MonthlyReportEditor from "./monthly-report-editor";

type GeneratedDraft = { summary: string; strengths: string; nextGoals: string; rating: string };
type GenerateResponse = GeneratedDraft & { success?: boolean; error?: string };

export default function MonthlyReportWorkspace({ students }: { students: MonthlyReportStudent[] }) {
  const [drafts, setDrafts] = useState<Record<string, GeneratedDraft>>({});
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [failedStudentIds, setFailedStudentIds] = useState<string[]>([]);
  const [rateLimited, setRateLimited] = useState(false);

  async function runGeneration(targetStudents: MonthlyReportStudent[]) {
    if (busy || targetStudents.length === 0) return;
    setBusy(true);
    setErrors([]);
    setFailedStudentIds([]);
    setRateLimited(false);
    setProgress("Menyiapkan draf...");
    const failures: string[] = [];
    const failedIds: string[] = [];
    let hitRateLimit = false;
    let completed = 0;

    for (const student of targetStudents) {
      setProgress(`Memproses ${completed + 1} dari ${targetStudents.length}: ${student.studentName}`);
      try {
        const response = await fetchWithAdminSessionRecovery("/api/admin/operations/reports/generate", {
          method: "POST", credentials: "same-origin", cache: "no-store",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ studentId: student.studentId, monthYear: student.period }),
        });
        const result = await response.json() as GenerateResponse;
        if (!response.ok || !result.success || !result.summary || !result.strengths || !result.nextGoals || !result.rating) {
          if (response.status === 429) hitRateLimit = true;
          throw new Error(
            response.status === 429
              ? "Batas penggunaan Gemini Free Tier tercapai. Tunggu sebentar lalu coba lagi."
              : result.error || "Gemini gagal membuat draf.",
          );
        }
        setDrafts((current) => ({ ...current, [student.studentId]: {
          summary: result.summary, strengths: result.strengths, nextGoals: result.nextGoals, rating: result.rating,
        } }));
      } catch (error) {
        failedIds.push(student.studentId);
        failures.push(`${student.studentName}: ${error instanceof Error ? error.message : "Gagal diproses"}`);
      }
      completed += 1;
    }

    setErrors(failures);
    setFailedStudentIds(failedIds);
    setRateLimited(hitRateLimit);
    setProgress(
      hitRateLimit
        ? `Sebagian proses terhenti karena batas penggunaan Gemini Free Tier (${completed - failures.length} dari ${targetStudents.length} selesai). Tunggu sebentar lalu tekan Coba Lagi.`
        : `Selesai: ${completed - failures.length} dari ${targetStudents.length} draf berhasil dibuat. Semua hasil tetap berupa draf dan belum disimpan atau dipublikasikan.`,
    );
    setBusy(false);
  }

  function generateAll() {
    void runGeneration(students);
  }

  function retryFailed() {
    const retryTargets = students.filter((student) => failedStudentIds.includes(student.studentId));
    void runGeneration(retryTargets.length ? retryTargets : students);
  }

  return <>
    <section className="admin-operations-actions" style={{ marginTop: 18, marginBottom: 12, alignItems: "center" }}>
      <button type="button" className="mpin-button" onClick={generateAll} disabled={busy || students.length === 0}>
        {busy ? "Sedang membuat draf..." : `Generate Semua Draf dengan Gemini AI (${students.length})`}
      </button>
      <span style={{ fontSize: 13, color: "var(--v6-color-text-muted, #5E6B64)" }}>Memproses satu per satu. Tidak menyimpan atau memublikasikan otomatis.</span>
    </section>
    {progress && <p role="status" aria-live="polite" style={{ margin: "8px 0" }}>{progress}</p>}
    {errors.length > 0 && <section className="mpin-error" role="alert" style={{ margin: "8px 0", padding: 12 }}>
      <strong>
        {rateLimited
          ? "Batas pemakaian Gemini Free Tier tercapai. Data laporan tetap aman."
          : `${errors.length} siswa gagal diproses:`}
      </strong>
      <ul>{errors.map((error) => <li key={error}>{error}</li>)}</ul>
      <div className="admin-operations-actions" style={{ marginTop: 10 }}>
        <button type="button" className="mpin-button mpin-button-secondary" onClick={retryFailed} disabled={busy}>
          {busy ? "Mencoba lagi..." : "Coba Lagi"}
        </button>
      </div>
    </section>}
    {students.length ? <section className="admin-billing-list" style={{ marginTop: 18 }}>
      {students.map((student) => <MonthlyReportEditor key={student.studentId} student={student} generatedDraft={drafts[student.studentId]} />)}
    </section> : <section className="admin-operations-empty" style={{ marginTop: 18 }}>Belum ada laporan sesi Tutor berstatus Terkirim pada periode ini. Tombol Generate akan aktif setelah laporan sesi tersedia.</section>}
  </>;
}
