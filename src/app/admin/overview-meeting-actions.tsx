"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = { meetingId: number; version: number; meetingDate: string; status: string | null; hasAttendance: boolean; linkUrl: string | null; topicId: number | null };

export default function OverviewMeetingActions({ meetingId, version, meetingDate, status, hasAttendance, linkUrl, topicId }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const editable = status === "scheduled" && !hasAttendance;
  const month = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit" }).format(new Date(meetingDate));

  async function remove() {
    if (!window.confirm("Hapus dan arsipkan jadwal ini? Data kelas tidak dihapus permanen.")) return;
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/admin/schedule", { method: "DELETE", cache: "no-store", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ meetingId, expectedVersion: version }) });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error || "Jadwal belum dapat dihapus.");
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Jadwal belum dapat dihapus.");
    } finally { setBusy(false); }
  }

  return <div className="admin-today-class-actions">
    {linkUrl ? <a className="mpin-button" href={linkUrl} target="_blank" rel="noopener noreferrer">Masuk</a> : <button type="button" className="mpin-button mpin-button-secondary" disabled title="Link pertemuan belum ditambahkan">Masuk</button>}
    {topicId ? <Link className="mpin-button mpin-button-secondary" href={`/admin/lessons?topicId=${topicId}`} target="_blank" rel="noopener noreferrer">Buka topik</Link> : <button type="button" className="mpin-button mpin-button-secondary" disabled title="Topik belum dipilih">Buka topik</button>}
    {editable ? <>
      <Link className="mpin-button mpin-button-secondary" href={`/admin/schedule?month=${month}&edit=${meetingId}`}>Edit</Link>
      <button type="button" className="mpin-button mpin-button-secondary" onClick={() => void remove()} disabled={busy}>{busy ? "Menghapus..." : "Hapus"}</button>
    </> : <small className="admin-operations-note">Edit/hapus terkunci setelah presensi atau sesi selesai.</small>}
    {error ? <p className="mpin-error" role="alert">{error}</p> : null}
  </div>;
}
