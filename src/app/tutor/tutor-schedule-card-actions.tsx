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
  const [opening, setOpening] = useState(false);
  const [error, setError] = useState("");
  const [topicError, setTopicError] = useState("");
  const editable = props.status === "scheduled" && !props.hasAttendance;


  async function openTopic() {
    if (!props.topicId) return;
    // Open synchronously from the click so the browser does not block the new tab.
    window.open(`/tutor/classes/${props.meetingId}/topic`, "_blank", "noopener,noreferrer");
    setOpening(true);
    setTopicError("");
    try {
      const response = await fetch(`/api/tutor/classes/${props.meetingId}/release-topic`, {
        method: "POST", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ allStudents: true }),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error || "Topik belum dapat dibuka.");
      router.refresh();
    } catch (reason) {
      setTopicError(reason instanceof Error ? reason.message : "Topik belum dapat dibuka.");
    } finally {
      setOpening(false);
    }
  }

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
    <Link className="mpin-button mpin-button-secondary" href={`/tutor/reports?meetingId=${props.meetingId}`} prefetch>Laporan Sesi</Link>
    {props.linkUrl
      ? <a className="mpin-button" href={props.linkUrl} target="_blank" rel="noopener noreferrer">Masuk</a>
      : <button type="button" className="mpin-button mpin-button-secondary" disabled title="Link kelas belum ditambahkan">Masuk</button>}
    {props.topicId
      ? <button type="button" className="mpin-button mpin-button-secondary" onClick={() => void openTopic()} disabled={opening} title="Pilih dan publikasikan topik kelas terlebih dahulu">{opening ? "Membuka topik..." : "Buka topik"}</button>
      : <button type="button" className="mpin-button mpin-button-secondary" disabled title="Topik belum dipilih">Buka topik</button>}
    {editable ? <>
      <Link className="mpin-button mpin-button-secondary" href={`/tutor/schedule/${props.meetingId}`}>Edit</Link>
      <button type="button" className="mpin-button mpin-button-secondary tutor-destructive-button" onClick={() => void remove()} disabled={busy}>
        {busy ? "Menghapus..." : "Hapus"}
      </button>
    </> : <small className="admin-operations-note">Jadwal tidak bisa diubah atau dihapus setelah presensi dicatat atau sesi selesai.</small>}
    {topicError ? <p className="mpin-error" role="alert">{topicError}</p> : null}
    {error ? <p className="mpin-error" role="alert">{error}</p> : null}
  </div>;
}
