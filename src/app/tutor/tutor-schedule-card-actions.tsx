"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  meetingId: number;
  version: number;
  meetingDate: string;
  status: string | null;
  hasAttendance: boolean;
  linkUrl: string | null;
  topicId: number | null;
};

export default function TutorScheduleCardActions(props: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const editable = props.status === "scheduled" && !props.hasAttendance;
  const month = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit",
  }).format(new Date(props.meetingDate));

  async function remove() {
    if (!window.confirm("Hapus dan arsipkan jadwal ini? Data kelas tidak dihapus permanen.")) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/tutor/schedule", {
        method: "DELETE", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ meetingId: props.meetingId, expectedVersion: props.version }),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error || "Jadwal belum dapat dihapus.");
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Jadwal belum dapat dihapus.");
    } finally {
      setBusy(false);
    }
  }

  return <div className="tutor-dashboard-class-buttons">
    {props.linkUrl
      ? <a className="mpin-button" href={props.linkUrl} target="_blank" rel="noopener noreferrer">Masuk</a>
      : <button type="button" className="mpin-button mpin-button-secondary" disabled title="Link pertemuan belum ditambahkan">Masuk</button>}
    {props.topicId
      ? <Link className="mpin-button mpin-button-secondary" href={`/tutor/classes/${props.meetingId}#topik`}>Buka topik</Link>
      : <button type="button" className="mpin-button mpin-button-secondary" disabled title="Topik belum dipilih">Buka topik</button>}
    {editable ? <>
      <Link className="mpin-button mpin-button-secondary" href={`/tutor/schedule/${props.meetingId}`}>Edit</Link>
      <button type="button" className="mpin-button mpin-button-secondary" onClick={() => void remove()} disabled={busy}>
        {busy ? "Menghapus..." : "Hapus"}
      </button>
    </> : <small className="admin-operations-note">Edit/hapus terkunci setelah presensi atau sesi selesai.</small>}
    {error ? <p className="mpin-error" role="alert">{error}</p> : null}
  </div>;
}
