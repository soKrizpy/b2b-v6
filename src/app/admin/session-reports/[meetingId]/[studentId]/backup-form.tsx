"use client";


import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import { useState } from "react";

const ratingItems = [
  { key: "participation", label: "Keaktifan" },
  { key: "problem_solving", label: "Pemecahan Masalah" },
  { key: "understanding", label: "Pemahaman Materi" },
  { key: "creativity", label: "Kreativitas" },
  { key: "independence", label: "Kemandirian" },
] as const;

type Evaluation = Record<(typeof ratingItems)[number]["key"], number>;

export default function AdminBackupReportForm(props: {
  meetingId: number;
  studentId: string;
  studentName: string;
  meetingTitle: string;
  topicTitle: string;
  originalTutorName: string;
  initialEvaluation?: Record<string, unknown> | null;
  initialTutorNote?: string | null;
}) {
  const initial = props.initialEvaluation ?? {};
  const [evaluation, setEvaluation] = useState<Evaluation>({
    participation: Number(initial.participation) || 0,
    problem_solving: Number(initial.problem_solving) || 0,
    understanding: Number(initial.understanding) || 0,
    creativity: Number(initial.creativity) || 0,
    independence: Number(initial.independence) || 0,
  });
  const [tutorNote, setTutorNote] = useState(props.initialTutorNote ?? "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const complete = ratingItems.every(({ key }) => evaluation[key] >= 1 && evaluation[key] <= 5) && Boolean(tutorNote.trim());

  async function submit() {
    if (!complete || busy) return;
    setBusy(true); setMessage(""); setIsError(false);
    try {
      const response = await fetchWithAdminSessionRecovery(`/api/admin/session-reports/${props.meetingId}/${props.studentId}/backup`, {
        method: "POST", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ evaluation, tutorNote }),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error || "Laporan Backup belum dapat dikirim.");
      setMessage("Laporan terkirim. Tutor asli tetap tercatat sebagai pemilik sesi.");
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "Laporan Backup belum dapat dikirim.");
    } finally { setBusy(false); }
  }

  return <section className="admin-schedule-form-card">
    <p className="mpin-eyebrow">BACKUP LAPORAN SESI</p>
    <h1>Isi Laporan (Backup)</h1>
    <p><strong>{props.studentName}</strong> · {props.meetingTitle}</p>
    <p>Topik: {props.topicTitle} · Tutor asli: {props.originalTutorName}</p>
    <p>Pengiriman dicatat atas nama Admin yang sedang login. Identitas Tutor asli pada sesi tidak diubah.</p>
    {ratingItems.map(({ key, label }) => (
      <fieldset key={key} style={{ border: 0, borderTop: "1px solid var(--border, #ddd)", padding: "14px 0" }}>
        <legend><strong>{label}</strong></legend>
        <div role="radiogroup" aria-label={label} style={{ display: "flex", gap: 8 }}>
          {[1, 2, 3, 4, 5].map(value => (
            <button key={value} type="button" role="radio" aria-checked={evaluation[key] === value}
              aria-label={`${value} dari 5 bintang`} disabled={busy}
              onClick={() => setEvaluation(current => ({ ...current, [key]: value }))}
              className={evaluation[key] >= value ? "mpin-button" : "mpin-button mpin-button-secondary"}>
              {value} ★
            </button>
          ))}
        </div>
      </fieldset>
    ))}
    <label style={{ display: "grid", gap: 8, margin: "16px 0" }}>
      <strong>Catatan Tutor</strong>
      <textarea rows={5} maxLength={2000} required value={tutorNote}
        onChange={event => setTutorNote(event.target.value)}
        placeholder="Tuliskan catatan berdasarkan pengamatan sesi." />
    </label>
    <button type="button" className="mpin-button" disabled={!complete || busy} onClick={() => void submit()}>
      {busy ? "Mengirim..." : "Kirim Laporan Backup"}
    </button>
    {!complete ? <p className="admin-operations-note">Lengkapi 5 rating bintang dan Catatan Tutor untuk mengirim.</p> : null}
    {message ? <p className={isError ? "mpin-error" : "mpin-message"} role={isError ? "alert" : "status"}>{message}</p> : null}
  </section>;
}
