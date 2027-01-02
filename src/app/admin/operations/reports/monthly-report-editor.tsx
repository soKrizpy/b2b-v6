"use client";

import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import { useEffect, useState } from "react";
import { MONTHLY_REPORT_RATINGS } from "@/lib/admin/monthly-report-validation";
import type { MonthlyReportStudent } from "@/lib/admin/monthly-reports";
import { formatJakartaDate } from "@/lib/date-format";


type GeneratedDraft = { summary: string; strengths: string; nextGoals: string; rating: string };

export default function MonthlyReportEditor({ student, generatedDraft }: { student: MonthlyReportStudent; generatedDraft?: GeneratedDraft }) {
  const [summary, setSummary] = useState(student.evaluation?.summary ?? "");
  const [strengths, setStrengths] = useState(student.evaluation?.strengths ?? "");
  const [nextGoals, setNextGoals] = useState(student.evaluation?.nextGoals ?? "");
  const [rating, setRating] = useState(student.evaluation?.rating ?? "");
  const [status, setStatus] = useState(student.evaluation?.status ?? "Belum dibuat");
  const [publishedVersion, setPublishedVersion] = useState(student.evaluation?.publishedVersion ?? null);
  const [busy, setBusy] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);
  const [aiRetryable, setAiRetryable] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    if (!generatedDraft) return;
    setSummary(generatedDraft.summary); setStrengths(generatedDraft.strengths);
    setNextGoals(generatedDraft.nextGoals); setRating(generatedDraft.rating);
    setMessage("Draf Gemini selesai dibuat. Periksa dan simpan secara manual jika sudah sesuai.");
    setError("");
    setAiRetryable(false);
  }, [generatedDraft]);

  async function generateWithAi() {
    setAiBusy(true); setMessage(""); setError(""); setAiRetryable(false);
    try {
      const response = await fetchWithAdminSessionRecovery("/api/admin/operations/reports/generate", {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: student.studentId, monthYear: student.period }),
      });
      const result = await response.json() as { success?: boolean; summary?: string; strengths?: string; nextGoals?: string; rating?: string; error?: string };
      if (!response.ok || !result.success || !result.summary || !result.strengths || !result.nextGoals || !result.rating) {
        const retryable = response.status === 429 || response.status >= 500;
        setAiRetryable(retryable);
        setError(
          response.status === 429
            ? "Batas penggunaan Gemini Free Tier sedang tercapai. Tunggu sebentar lalu tekan Coba Lagi."
            : result.error || "Gemini belum dapat menyusun draf."
        );
        return;
      }
      setSummary(result.summary); setStrengths(result.strengths); setNextGoals(result.nextGoals); setRating(result.rating);
      setMessage("Draf Gemini Free Tier selesai. Nama siswa/Tutor dan ID akun tidak dikirim; nama yang cocok di catatan bebas disamarkan. Periksa hasilnya sebelum menyimpan atau memublikasikan.");
    } catch (reason) {
      setAiRetryable(true);
      setError(reason instanceof Error ? reason.message : "Gemini belum dapat menyusun draf.");
    } finally { setAiBusy(false); }
  }
  async function save(action: "draft" | "publish") {
    setBusy(true); setMessage(""); setError("");
    try {
      const response = await fetchWithAdminSessionRecovery("/api/admin/operations/reports", {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: student.studentId, monthYear: student.period, summary, strengths, nextGoals, rating: rating || null, action }),
      });
      const result = await response.json() as { success?: boolean; status?: string; version?: number; publishedVersion?: number | null; warning?: string; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error || "Laporan belum dapat disimpan.");
      setStatus(result.status ?? action);
      if (action === "publish") {
        setPublishedVersion(result.version ?? null);
        setMessage("Versi resmi berhasil diperbarui dan draf telah ditutup. Tautan keluarga akan menampilkan versi terbaru.");
      } else {
        setPublishedVersion(result.publishedVersion ?? publishedVersion);
        setMessage(result.publishedVersion
          ? "Draf tersimpan. Versi dipublikasikan sebelumnya tetap aktif di Parent Hub."
          : "Draf laporan progres tersimpan. Belum ada versi dipublikasikan.");
      }
      if (result.warning) setError(result.warning);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Terjadi kesalahan.");
    } finally { setBusy(false); }
  }
  const field: React.CSSProperties = { display: "grid", gap: 7, marginTop: 14 };
  const control: React.CSSProperties = { width: "100%", padding: 11, border: "1px solid var(--border, #d1d5db)", borderRadius: 9, color: "inherit", background: "var(--card, #fff)" };
  return <article className="admin-meeting-card">
    <div className="admin-meeting-card-header"><div><p className="mpin-eyebrow">LAPORAN BULANAN · {student.period}</p><h2>{student.studentName}</h2><p>{student.sessions.length} laporan sesi terkirim · Tutor terakhir: {student.sessions[student.sessions.length - 1]?.tutorName ?? "—"}</p></div><span className="admin-operations-live">{status === "published" ? "Dipublikasikan" : status === "draft" ? (publishedVersion ? "Draf baru · versi dipublikasikan tetap aktif" : "Draft") : "Belum dibuat"}</span></div>
    <details className="admin-billing-details" open>
      <summary>Sumber laporan Tutor ({student.sessions.length} sesi)</summary>
      {student.sessions.map((session) => <section key={session.meetingId} style={{ padding: "12px 0", borderBottom: "1px solid var(--border, #e5e7eb)" }}>
        <strong>{session.topicTitle}</strong><p style={{ margin: "4px 0", color: "var(--v6-color-text-muted, #5E6B64)" }}>{formatJakartaDate(session.date)} · {session.tutorName}</p>
        {session.taughtContent && <p><b>Materi:</b> {session.taughtContent}</p>}
        {session.strengths && <p><b>Kekuatan:</b> {session.strengths}</p>}
        {session.difficulties && <p><b>Tantangan:</b> {session.difficulties}</p>}
        {session.feedback && <p><b>Evaluasi:</b> {session.feedback}</p>}
        {session.nextPractice && <p><b>Latihan berikutnya:</b> {session.nextPractice}</p>}
        <p style={{ whiteSpace: "pre-wrap" }}><b>Catatan Tutor:</b> {session.tutorNote || "Tidak ada catatan."}</p>
        <small>Rating: {Object.entries(session.evaluation).map(([key, value]) => key.replaceAll("_", " ") + " " + value + "/5").join(" · ") || "Belum lengkap"}</small>
      </section>)}
    </details>
    <p style={{ marginTop: 12, fontSize: 13, color: "var(--v6-color-text-muted, #5E6B64)" }}>Draf dibuat memakai Gemini API Free Tier. Nama siswa/Tutor dan ID akun tidak dikirim; nama yang cocok pada catatan bebas disamarkan. Google dapat menggunakan konten Free Tier untuk meningkatkan produknya. Gunakan fitur ini hanya jika kebijakan tersebut dapat diterima. Draf belum disimpan atau dipublikasikan sampai Admin meninjau dan menyetujuinya.</p>
    <label style={field}><b>Evaluasi keseluruhan</b><select value={rating} onChange={(event) => setRating(event.target.value)} style={control}><option value="">Pilih evaluasi</option>{MONTHLY_REPORT_RATINGS.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
    <label style={field}><b>Ringkasan perkembangan</b><textarea rows={4} maxLength={5000} value={summary} onChange={(event) => setSummary(event.target.value)} style={control} placeholder="Rangkum perkembangan kompetensi, pemahaman, kemandirian, dan kualitas proyek siswa selama bulan ini." /></label>
    <label style={field}><b>Kekuatan dan pencapaian</b><textarea rows={3} maxLength={3000} value={strengths} onChange={(event) => setStrengths(event.target.value)} style={control} placeholder="Tuliskan kekuatan yang konsisten terlihat dari laporan sesi." /></label>
    <label style={field}><b>Target dan rekomendasi berikutnya</b><textarea rows={3} maxLength={3000} value={nextGoals} onChange={(event) => setNextGoals(event.target.value)} style={control} placeholder="Tuliskan target belajar dan dukungan yang dapat diberikan di rumah." /></label>
    <div className="admin-operations-actions" style={{ marginTop: 16 }}>
      <button type="button" className="mpin-button mpin-button-secondary" disabled={busy || aiBusy} onClick={() => void generateWithAi()}>{aiBusy ? "Merangkum dengan AI..." : "Buat Draf dengan Gemini AI"}</button>
      <button type="button" className="mpin-button mpin-button-secondary" disabled={busy || aiBusy} onClick={() => void save("draft")}>{busy ? "Menyimpan..." : "Simpan Draf"}</button>
      <button type="button" className="mpin-button" disabled={busy || aiBusy || summary.trim().length < 20 || strengths.trim().length < 10 || nextGoals.trim().length < 10 || !rating} onClick={() => void save("publish")}>Publikasikan Laporan</button>
    </div>
    {error && (
      <div className="mpin-error" role="alert" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <span>{error}</span>
        {aiRetryable && (
          <button
            type="button"
            className="mpin-button mpin-button-secondary"
            disabled={busy || aiBusy}
            onClick={() => void generateWithAi()}
          >
            Coba Lagi
          </button>
        )}
      </div>
    )}
    {message && <p className="mpin-message" role="status">{message}</p>}
  </article>;
}
