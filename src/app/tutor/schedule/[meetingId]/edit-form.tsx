"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

type Props = {
  meeting: { id: number; version: number; title: string; meetingDate: string; durationMinutes: number; linkUrl: string | null; topicId: number | null };
  topics: Array<{ id: number; title: string; moduleTitle: string }>;
};

const dateKey = (value: string) => new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit",
}).format(new Date(value));
const timeKey = (value: string) => new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit",
}).format(new Date(value));
const toJakartaIso = (date: string, time: string) => new Date(date + "T" + time + ":00+07:00").toISOString();

export default function TutorScheduleEditForm({ meeting, topics }: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(meeting.title);
  const [date, setDate] = useState(dateKey(meeting.meetingDate));
  const [time, setTime] = useState(timeKey(meeting.meetingDate));
  const [duration, setDuration] = useState(String(meeting.durationMinutes));
  const [linkUrl, setLinkUrl] = useState(meeting.linkUrl ?? "");
  const [topicId, setTopicId] = useState(meeting.topicId ? String(meeting.topicId) : "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/tutor/schedule", {
        method: "PATCH", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          meetingId: meeting.id, expectedVersion: meeting.version,
          title: title.trim(), meetingDate: toJakartaIso(date, time),
          durationMinutes: Number(duration), linkUrl: linkUrl.trim() || null,
          topicId: topicId ? Number(topicId) : null,
        }),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error || "Jadwal belum dapat disimpan.");
      router.push("/tutor");
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Jadwal belum dapat disimpan.");
    } finally {
      setBusy(false);
    }
  }

  return <section className="admin-schedule-form-card">
    <div className="admin-schedule-section-heading">
      <div><p className="mpin-eyebrow">EDIT JADWAL TUTOR</p><h2>Perbarui kelas</h2></div>
    </div>
    <form className="admin-schedule-form" onSubmit={submit}>
      <label>Nama kelas<input required minLength={3} maxLength={120} value={title} onChange={event => setTitle(event.target.value)} /></label>
      <div className="admin-schedule-form-row">
        <label>Tanggal<input type="date" required value={date} onChange={event => setDate(event.target.value)} /></label>
        <label>Waktu (WIB)<input type="time" required value={time} onChange={event => setTime(event.target.value)} /></label>
        <label>Durasi<select value={duration} onChange={event => setDuration(event.target.value)}>
          {[30,45,60,90,120,180,240].map(value => <option value={value} key={value}>{value} menit</option>)}
        </select></label>
      </div>
      <label>Topik pertemuan<select value={topicId} onChange={event => setTopicId(event.target.value)}>
        <option value="">Tanpa topik</option>
        {topics.map(topic => <option value={topic.id} key={topic.id}>{topic.moduleTitle} · {topic.title}</option>)}
      </select></label>
      <label>Link pertemuan<input type="url" maxLength={2048} value={linkUrl} onChange={event => setLinkUrl(event.target.value)} placeholder="https://..." /></label>
      <p className="admin-operations-note">Peserta dan Tutor penanggung jawab tidak dapat diubah dari halaman ini.</p>
      {error ? <p className="mpin-error" role="alert">{error}</p> : null}
      <div className="admin-operations-actions">
        <button className="mpin-button" type="submit" disabled={busy}>{busy ? "Menyimpan..." : "Simpan perubahan"}</button>
        <button className="mpin-button mpin-button-secondary" type="button" disabled={busy} onClick={() => router.push("/tutor")}>Batal</button>
      </div>
    </form>
  </section>;
}
