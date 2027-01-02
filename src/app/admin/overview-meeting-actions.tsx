"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";

type Props = { meetingId: number; version: number; meetingDate: string; status: string | null; hasAttendance: boolean; linkUrl: string | null; topicId: number | null; studentReportStatuses: Array<{ studentId: string; studentName: string; status: "missing" | "draft" | "submitted"; backupAvailable: boolean; backupBlockReason: string | null }>; reportStatusVisible: boolean };

export default function OverviewMeetingActions({ meetingId, version, meetingDate, status, hasAttendance, linkUrl, topicId, studentReportStatuses, reportStatusVisible }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [releaseMessage, setReleaseMessage] = useState("");
  const [releaseError, setReleaseError] = useState(false);
  const editable = status === "scheduled" && !hasAttendance;
  const month = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit" }).format(new Date(meetingDate));

  async function releaseTopic() {
    if (busy) return;
    setBusy(true);
    setReleaseMessage("");
    setReleaseError(false);
    try {
      const response = await fetch(`/api/admin/meetings/${meetingId}/release-topic`, {
        method: "POST",
        cache: "no-store",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const result = await response.json() as { success?: boolean; message?: string; error?: string; releasedStudents?: number };
      if (!response.ok || !result.success) throw new Error(result.error || "Topik belum dapat dirilis untuk siswa.");
      setReleaseMessage(result.message || `Topik berhasil dirilis untuk ${result.releasedStudents ?? 0} siswa.`);
    } catch (reason) {
      setReleaseError(true);
      setReleaseMessage(reason instanceof Error ? reason.message : "Topik belum dapat dirilis untuk siswa.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!window.confirm("Hapus dan arsipkan jadwal ini? Data kelas tidak dihapus permanen.")) return;
    setBusy(true); setError("");
    try {
      const response = await fetchWithAdminSessionRecovery("/api/admin/schedule", { method: "DELETE", cache: "no-store", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ meetingId, expectedVersion: version }) });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error || "Jadwal belum dapat dihapus.");
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Jadwal belum dapat dihapus.");
    } finally { setBusy(false); }
  }

  return <div className="admin-today-class-actions">
    {reportStatusVisible ? (
      <section className="admin-session-report-status" aria-label="Status laporan sesi (read-only)">
        <strong>Status Laporan Sesi · Read-only</strong>
        {studentReportStatuses.length ? studentReportStatuses.map((student) => (
          <div key={student.studentId} className="admin-session-report-student">
            <p>{student.studentName}: {student.status === "submitted" ? "Laporan terkirim" : student.status === "draft" ? "Draft" : "Belum Dilaporkan"}</p>
            {student.status === "submitted" ? null : student.backupAvailable ? (
              <Link className="mpin-button" href={`/admin/session-reports/${meetingId}/${student.studentId}`}>Isi Laporan (Backup)</Link>
            ) : <small className="admin-operations-note">{student.backupBlockReason}</small>}
          </div>
        )) : <p>Belum ada siswa yang ditautkan ke sesi ini.</p>}
      </section>
    ) : null}
    {linkUrl ? <a className="mpin-button" href={linkUrl} target="_blank" rel="noopener noreferrer">Masuk</a> : <button type="button" className="mpin-button mpin-button-secondary" disabled title="Link kelas belum ditambahkan">Masuk</button>}
    {topicId ? <a className="mpin-button mpin-button-secondary" href={`/admin/lessons/topic/${meetingId}`} target="_blank" rel="noopener noreferrer" onClick={() => void releaseTopic()} aria-label="Buka materi di tab baru dan rilis topik untuk siswa">{busy ? "Membuka topik..." : "Buka topik"}</a> : <button type="button" className="mpin-button mpin-button-secondary" disabled title="Topik belum dipilih">Buka topik</button>}
    {editable ? <>
      <Link className="mpin-button mpin-button-secondary" href={`/admin/schedule?month=${month}&edit=${meetingId}`}>Edit</Link>
      <button type="button" className="mpin-button mpin-button-secondary admin-destructive-button" onClick={() => void remove()} disabled={busy}>{busy ? "Menghapus..." : "Hapus"}</button>
    </> : <small className="admin-operations-note">Jadwal tidak bisa diubah atau dihapus setelah presensi dicatat atau sesi selesai.</small>}
    {releaseMessage ? <p className={releaseError ? "mpin-error" : "mpin-message"} role={releaseError ? "alert" : "status"}>{releaseMessage}</p> : null}
    {error ? <p className="mpin-error" role="alert">{error}</p> : null}
  </div>;
}
