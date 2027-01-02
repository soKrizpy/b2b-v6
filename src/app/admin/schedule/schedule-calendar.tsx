"use client";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { ScheduleCalendarEvent, ScheduleModule, SchedulePerson, ScheduleTopic, StudentScheduleDefault } from "@/lib/admin/schedule-calendar";
import Link from "next/link";
import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import { shouldAutoEnrollModule } from "@/lib/admin/schedule-auto-enroll";
import { filterScheduleTopics } from "@/lib/admin/schedule-module-selection";
import {
  clearScheduleDraft,
  readScheduleDraft,
  scheduleDraftStorageKey,
  writeScheduleDraft,
} from "@/lib/admin/schedule-draft";

type Props = { month: string; initialSelectedDate: string; initialEditId?: string; events: ScheduleCalendarEvent[]; tutors: SchedulePerson[]; students: SchedulePerson[]; modules: ScheduleModule[]; topics: ScheduleTopic[]; studentScheduleDefaults: Record<string, StudentScheduleDefault | null> };
type Draft = { title: string; date: string; time: string; duration: string; tutorId: string; studentIds: string[]; moduleId: string; topicId: string; linkUrl: string; seriesCount: string; autoEnrollModule: boolean };
const emptyDraft = (date: string): Draft => ({ title: "", date, time: "09:00", duration: "60", tutorId: "", studentIds: [], moduleId: "", topicId: "", linkUrl: "", seriesCount: "1", autoEnrollModule: true });
const dateKey = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));
const timeLabel = (iso: string) => new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
const monthLabel = (month: string) => new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(month + "-01T00:00:00Z"));
const statusTone = (status: string | null) => status === "scheduled" ? "is-scheduled" : status === "selesai" ? "is-completed" : status === "terlewat" ? "is-overdue" : status === "cancelled" ? "is-cancelled" : "is-neutral";
const statusLabel = (status: string | null) => status === "scheduled" ? "Terjadwal" : status === "selesai" ? "Selesai" : status === "terlewat" ? "Terlewat" : status === "cancelled" ? "Dibatalkan" : status ?? "—";
const makeLocalDateTime = (date: string, time: string) => new Date(date + "T" + time + ":00+07:00").toISOString();
const getDraftStorage = () => {
  try { return typeof window === "undefined" ? undefined : window.sessionStorage; }
  catch { return undefined; }
};

export default function ScheduleCalendar({ month, initialSelectedDate, initialEditId, events, tutors, students, modules, topics, studentScheduleDefaults }: Props) {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState(() => initialSelectedDate);
  const [editing, setEditing] = useState<ScheduleCalendarEvent | null>(null);
  const [draft, setDraft] = useState<Draft>(() => emptyDraft(selectedDate));
  const [formOpen, setFormOpen] = useState(false);
  const [pendingRemove, setPendingRemove] = useState<ScheduleCalendarEvent | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [draftKey, setDraftKey] = useState<string | null>(null);
  const [draftReady, setDraftReady] = useState(false);
  const formCardRef = useRef<HTMLElement>(null);
  const formHeadingRef = useRef<HTMLHeadingElement>(null);
  const days = useMemo(() => {
    const [year, m] = month.split("-").map(Number);
    const first = new Date(Date.UTC(year, m - 1, 1));
    const offset = (first.getUTCDay() + 6) % 7;
    const count = new Date(Date.UTC(year, m, 0)).getUTCDate();
    const cells: Array<{ date: string; inMonth: boolean }> = [];
    for (let i = 0; i < offset; i++) {
      const d = new Date(Date.UTC(year, m - 1, 1 - (offset - i)));
      cells.push({ date: d.toISOString().slice(0, 10), inMonth: false });
    }
    for (let d = 1; d <= count; d++) cells.push({ date: month + "-" + String(d).padStart(2, "0"), inMonth: true });
    while (cells.length % 7) {
      const d = new Date(Date.UTC(year, m, cells.length - offset - count + 1));
      cells.push({ date: d.toISOString().slice(0, 10), inMonth: false });
    }
    return cells;
  }, [month, initialSelectedDate]);
  const todayDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const selectedEvents = events.filter(e => dateKey(e.meetingDate) === selectedDate);
  const selectedModule = modules.find(module => String(module.id) === draft.moduleId) ?? null;
  const filteredTopics = useMemo(() => filterScheduleTopics(topics, draft.moduleId), [topics, draft.moduleId]);
  const studentsToAutoEnroll = selectedModule
    ? draft.studentIds.filter(studentId => shouldAutoEnrollModule({
      topicModuleId: selectedModule.id,
      activeModuleId: studentScheduleDefaults[studentId] ? Number(studentScheduleDefaults[studentId]?.moduleId) : null,
      enabled: true,
    }))
    : [];
  const shiftMonth = (delta: number) => {
    const [y, m] = month.split("-").map(Number);
    const next = new Date(Date.UTC(y, m - 1 + delta, 1));
    router.push("/admin/schedule?month=" + next.toISOString().slice(0, 7) + "&day=" + selectedDate.slice(-2));
  };
  const goToToday = () => {
    setSelectedDate(todayDate);
    setEditing(null);
    setPendingRemove(null);
    setDraft(emptyDraft(todayDate));
    setDraftKey(null);
    setDraftReady(false);
    setFormOpen(false);
    setError("");
    setNotice("");
    router.push("/admin/schedule?month=" + todayDate.slice(0, 7) + "&day=" + Number(todayDate.slice(-2)));
  };
  const startCreate = (date = selectedDate) => {
    const key = scheduleDraftStorageKey(month, "new-" + date);
    const saved = readScheduleDraft(getDraftStorage(), key);
    setEditing(null); setPendingRemove(null); setDraft(saved ? { ...emptyDraft(date), ...saved, moduleId: saved.moduleId ?? "", autoEnrollModule: saved.autoEnrollModule !== false } : emptyDraft(date));
    setDraftKey(key); setDraftReady(true);
    setError(""); setNotice(""); setFormOpen(true);
  };
  useEffect(() => {
    const nextDate = initialSelectedDate;
    setSelectedDate(nextDate);
    setEditing(null);
    setPendingRemove(null);
    setDraft(emptyDraft(nextDate));
    setDraftKey(null);
    setDraftReady(false);
    setFormOpen(false);
    setError("");
    setNotice("");
  }, [month]);
  useEffect(() => {
    if (!initialEditId) return;
    const item = events.find((event) => event.id === Number(initialEditId));
    if (!item) return;
    setSelectedDate(dateKey(item.meetingDate));
    setEditing(item);
    setPendingRemove(null);
    const key = scheduleDraftStorageKey(month, "edit-" + item.id);
    const serverDraft = { title: item.title, date: dateKey(item.meetingDate), time: timeLabel(item.meetingDate), duration: String(item.durationMinutes), tutorId: item.teacherId ?? "", studentIds: [...item.studentIds], moduleId: item.moduleId ? String(item.moduleId) : (item.topicId ? String(topics.find(topic => topic.id === item.topicId)?.moduleId ?? "") : ""), topicId: item.topicId ? String(item.topicId) : "", linkUrl: item.linkUrl ?? "", seriesCount: "1", autoEnrollModule: true };
    const savedDraft = readScheduleDraft(getDraftStorage(), key);
    setDraft(savedDraft ? { ...serverDraft, ...savedDraft, moduleId: savedDraft.moduleId ?? serverDraft.moduleId, autoEnrollModule: savedDraft.autoEnrollModule !== false } : serverDraft);
    setDraftKey(key);
    setDraftReady(true);
    setError(""); setNotice(""); setFormOpen(true);
  }, [initialEditId, events, month]);
  useEffect(() => {
    if (!formOpen || !draftReady || !draftKey) return;
    writeScheduleDraft(getDraftStorage(), draftKey, draft);
  }, [draft, draftKey, draftReady, formOpen]);
  const cancelForm = () => {
    if (draftKey) clearScheduleDraft(getDraftStorage(), draftKey);
    setDraftKey(null); setDraftReady(false); setFormOpen(false); setEditing(null);
    setError("");
    if (initialEditId) router.replace("/admin/schedule?month=" + month + "&day=" + Number(selectedDate.slice(-2)));
  };
  useEffect(() => {
    if (!formOpen || !editing) return;
    const frame = window.requestAnimationFrame(() => {
      formCardRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      formHeadingRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [formOpen, editing]);
  const startEdit = (item: ScheduleCalendarEvent) => {
    setEditing(item); setPendingRemove(null);
    const key = scheduleDraftStorageKey(month, "edit-" + item.id);
    const serverDraft = { title: item.title, date: dateKey(item.meetingDate), time: timeLabel(item.meetingDate), duration: String(item.durationMinutes), tutorId: item.teacherId ?? "", studentIds: [...item.studentIds], moduleId: item.moduleId ? String(item.moduleId) : String(topics.find(topic => topic.id === item.topicId)?.moduleId ?? ""), topicId: item.topicId ? String(item.topicId) : "", linkUrl: item.linkUrl ?? "", seriesCount: "1", autoEnrollModule: true };
    const savedDraft = readScheduleDraft(getDraftStorage(), key);
    setDraft({ ...serverDraft, ...(savedDraft ?? {}), moduleId: savedDraft?.moduleId ?? serverDraft.moduleId, autoEnrollModule: savedDraft?.autoEnrollModule !== false });
    setDraftKey(key); setDraftReady(true);
    setError(""); setNotice(""); setFormOpen(true);
  };
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setNotice("");
    if (draftKey) writeScheduleDraft(getDraftStorage(), draftKey, draft);
    try {
      const payload = { title: draft.title.trim(), moduleId: draft.moduleId ? Number(draft.moduleId) : null, meetingDate: makeLocalDateTime(draft.date, draft.time), durationMinutes: Number(draft.duration), tutorId: draft.tutorId, studentIds: draft.studentIds, topicId: draft.topicId ? Number(draft.topicId) : null, linkUrl: draft.linkUrl.trim() || null, seriesCount: editing ? 1 : Number(draft.seriesCount), autoEnrollModule: draft.autoEnrollModule !== false };
      const response = await fetchWithAdminSessionRecovery("/api/admin/schedule", { method: editing ? "PATCH" : "POST", cache: "no-store", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing ? { ...payload, meetingId: editing.id, expectedVersion: editing.version } : payload) });
      const result = await response.json() as { success?: boolean; error?: string; series?: { session_count?: number }; autoEnrolledStudentCount?: number };
      if (!response.ok || !result.success) { setError(result.error || "Jadwal belum dapat disimpan."); return; }
      setNotice((editing ? "Jadwal berhasil diperbarui." : result.series ? `Berhasil membuat ${result.series.session_count ?? Number(draft.seriesCount)} sesi mingguan untuk grup siswa yang dipilih.` : "Jadwal berhasil ditambahkan.") + (result.autoEnrolledStudentCount ? ` Modul aktif diperbarui untuk ${result.autoEnrolledStudentCount} siswa.` : ""));
      if (draftKey) clearScheduleDraft(getDraftStorage(), draftKey);
      setDraftKey(null); setDraftReady(false);
      setFormOpen(false); setEditing(null);
      router.replace("/admin/schedule?month=" + month + "&day=" + Number(draft.date.slice(-2)));
      router.refresh();
    } catch { setError("Jadwal belum dapat disimpan. Periksa koneksi lalu coba lagi."); }
    finally { setBusy(false); }
  }
  async function confirmRemove(item: ScheduleCalendarEvent) {
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetchWithAdminSessionRecovery("/api/admin/schedule", { method: "DELETE", cache: "no-store", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ meetingId: item.id, expectedVersion: item.version }) });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) { setError(result.error || "Jadwal belum dapat dihapus."); return; }
      setPendingRemove(null);
      setNotice("Jadwal berhasil dihapus dan diarsipkan."); router.refresh();
    } catch { setError("Jadwal belum dapat dihapus. Periksa koneksi lalu coba lagi."); }
    finally { setBusy(false); }
  }
  return <div className="admin-schedule-workspace">
    <section className="admin-schedule-calendar" aria-label="Kalender jadwal">
      <div className="admin-schedule-calendar-header">
        <div><p className="mpin-eyebrow">KALENDER KELAS</p><h2>{monthLabel(month)}</h2></div>
        <div className="admin-schedule-month-actions"><button type="button" className="mpin-button mpin-button-secondary" onClick={() => shiftMonth(-1)} aria-label="Bulan sebelumnya">‹</button><button type="button" className="mpin-button mpin-button-secondary admin-schedule-today-button" onClick={goToToday}>Hari ini</button><button type="button" className="mpin-button mpin-button-secondary" onClick={() => shiftMonth(1)} aria-label="Bulan berikutnya">›</button><button type="button" className="mpin-button" onClick={() => startCreate()}>+ Tambah jadwal</button></div>
      </div>
      <div className="admin-schedule-grid">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map(day => <div className="admin-schedule-weekday" key={day}>{day}</div>)}
        {days.map(cell => {
          const count = events.filter(e => dateKey(e.meetingDate) === cell.date).length;
          return <button key={cell.date} type="button" disabled={!cell.inMonth} aria-label={new Intl.DateTimeFormat("id-ID", { dateStyle: "full", timeZone: "UTC" }).format(new Date(cell.date + "T12:00:00Z")) + (count ? `, ${count} kelas` : "")} aria-pressed={selectedDate === cell.date} className={"admin-schedule-day" + (cell.inMonth ? "" : " is-outside") + (cell.date === todayDate ? " is-today" : "") + (count ? " has-events" : "") + (count >= 3 ? " has-high-density" : count === 2 ? " has-medium-density" : count === 1 ? " has-low-density" : "") + (selectedDate === cell.date ? " is-selected" : "")} onClick={() => { setSelectedDate(cell.date); setFormOpen(false); setPendingRemove(null); }}>
            <span>{Number(cell.date.slice(-2))}</span>{count ? <small>{count} kelas</small> : null}
          </button>;
        })}
      </div>
    </section>
    {formOpen ? <section ref={formCardRef} className="admin-schedule-form-card">
      <div className="admin-schedule-section-heading"><div><p className="mpin-eyebrow">{editing ? "EDIT JADWAL" : "JADWAL BARU"}</p><h2 ref={formHeadingRef} tabIndex={-1}>{editing ? "Perbarui jadwal" : "Tambah jadwal kelas"}</h2></div><button type="button" className="mpin-button mpin-button-secondary" onClick={cancelForm}>Tutup</button></div>
      <form className="admin-schedule-form" onSubmit={submit}>
        <label>Nama kelas<input required minLength={3} maxLength={120} value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} placeholder="Contoh: Scratch — Kelompok A"/></label>
        <div className="admin-schedule-form-row"><label>Tanggal<input type="date" required value={draft.date} onChange={e => setDraft({ ...draft, date: e.target.value })}/></label><label>Waktu (WIB)<input type="time" required value={draft.time} onChange={e => setDraft({ ...draft, time: e.target.value })}/></label><label>Durasi<select value={draft.duration} onChange={e => setDraft({ ...draft, duration: e.target.value })}><option value="30">30 menit</option><option value="45">45 menit</option><option value="60">60 menit</option><option value="90">90 menit</option><option value="120">120 menit</option><option value="180">180 menit</option><option value="240">240 menit</option></select></label></div>
        <label>Jumlah pertemuan mingguan<input type="number" min={1} max={52} step={1} required disabled={Boolean(editing)} value={draft.seriesCount} onChange={e => setDraft({ ...draft, seriesCount: e.target.value })} /><small>1 = satu pertemuan. 2–52 = dibuat setiap 7 hari pada hari dan jam yang sama, untuk Tutor dan seluruh siswa yang dipilih.</small></label>
        <label>Modul<select required value={draft.moduleId} onChange={e => setDraft(current => ({ ...current, moduleId: e.target.value, topicId: "" }))}><option value="">Pilih modul</option>{modules.map(module => <option value={module.id} key={module.id}>{module.title}</option>)}</select><small>Modul menjadi acuan auto-enroll siswa. Jika topik dikosongkan, modul tidak disimpan ke data jadwal.</small></label>
        <label>Topik pertemuan<select value={draft.topicId} disabled={!draft.moduleId} onChange={e => setDraft({ ...draft, topicId: e.target.value })}><option value="">{draft.moduleId ? "Ikuti progres otomatis siswa (opsional)" : "Pilih modul terlebih dahulu"}</option>{filteredTopics.map(topic => <option value={topic.id} key={topic.id}>{topic.title}</option>)}</select></label>
        {selectedModule && draft.studentIds.length > 0 && studentsToAutoEnroll.length > 0 ? <p className="admin-operations-note" role="status">
          {draft.autoEnrollModule !== false
            ? `Saat jadwal disimpan, modul aktif untuk ${studentsToAutoEnroll.length} siswa akan diatur ke ${selectedModule.title}.`
            : `Modul ${selectedModule.title} dipilih, tetapi auto-enroll dimatikan. Modul aktif siswa tidak akan berubah.`}
        </p> : null}
        <label className="admin-schedule-auto-enroll-option">
          <input type="checkbox" checked={draft.autoEnrollModule !== false} onChange={e => setDraft(current => ({ ...current, autoEnrollModule: e.target.checked }))} />
          <span>Aktifkan modul ini sebagai modul aktif siswa</span>
        </label>
        <label>Link kelas<input type="url" maxLength={2048} value={draft.linkUrl} onChange={e => setDraft({ ...draft, linkUrl: e.target.value })} placeholder="https://..." /><small>Masukkan tautan kelas dari platform yang digunakan.</small></label>
        <label>Tutor<select required value={draft.tutorId} onChange={e => setDraft({ ...draft, tutorId: e.target.value })}><option value="">Pilih Tutor</option>{tutors.map(t => <option value={t.id} key={t.id}>{t.name}</option>)}</select></label>
        <label>Siswa (pilih satu atau lebih)<select multiple required size={Math.min(6, Math.max(3, students.length))} value={draft.studentIds} onChange={e => { const studentIds = Array.from(e.target.selectedOptions, o => o.value); const enrollment = studentIds.length === 1 ? studentScheduleDefaults[studentIds[0]] : null; setDraft(current => ({ ...current, studentIds, ...(studentIds.length === 1 ? { moduleId: enrollment?.moduleId ?? "", topicId: enrollment?.topicId ?? "" } : {}) })); }}>{students.map(s => <option value={s.id} key={s.id}>{s.name}</option>)}</select><small>Pilih 1–20 siswa. Gunakan Ctrl (Windows) untuk memilih lebih dari satu.</small></label>
        {draft.studentIds.length === 1 && !studentScheduleDefaults[draft.studentIds[0]] ? <p className="mpin-warning">Siswa ini belum memiliki modul aktif. <Link href="/admin/students">Atur modul siswa</Link>.</p> : null}
        {draft.studentIds.length === 1 && studentScheduleDefaults[draft.studentIds[0]] ? <p className="admin-operations-note">Modul aktif: {studentScheduleDefaults[draft.studentIds[0]]?.moduleTitle}. Topik berikutnya terisi otomatis jika tersedia; Anda tetap dapat mengubahnya.</p> : null}
        {error ? <p className="mpin-error" role="alert">{error}</p> : null}
        <div className="admin-operations-actions"><button className="mpin-button" type="submit" disabled={busy}>{busy ? "Menyimpan..." : editing ? "Simpan perubahan" : "Buat jadwal"}</button><button className="mpin-button mpin-button-secondary" type="button" onClick={cancelForm} disabled={busy}>Batal</button></div>
      </form>
    </section> : null}
    <section className="admin-schedule-day-panel">
      <div className="admin-schedule-section-heading"><div><p className="mpin-eyebrow">AGENDA HARIAN</p><h2>{new Intl.DateTimeFormat("id-ID", { dateStyle: "full", timeZone: "UTC" }).format(new Date(selectedDate + "T12:00:00Z"))}</h2></div><button type="button" className="mpin-button mpin-button-secondary admin-schedule-add-secondary" onClick={() => startCreate()}>Tambah jadwal pada tanggal ini</button></div>
      {pendingRemove ? (
        <div className="mpin-warning" role="alertdialog" aria-label="Konfirmasi arsipkan jadwal" style={{ marginBottom: 12 }}>
          <p style={{ margin: "0 0 8px" }}>Hapus jadwal “{pendingRemove.title}”? Data akan diarsipkan, bukan dihapus permanen.</p>
          <div className="admin-operations-actions">
            <button type="button" className="mpin-button" disabled={busy} onClick={() => void confirmRemove(pendingRemove)}>
              {busy ? "Menghapus..." : "Ya, Hapus & Arsipkan"}
            </button>
            <button type="button" className="mpin-button mpin-button-secondary" disabled={busy} onClick={() => setPendingRemove(null)}>
              Batal
            </button>
          </div>
        </div>
      ) : null}
      {selectedEvents.length ? <div className="admin-schedule-event-list">{selectedEvents.map(item => <article className="admin-schedule-event" key={item.id}>
        <div className="admin-schedule-event-heading">
          <div className="admin-schedule-event-title"><h3>{item.title}</h3></div>
          <span className={"admin-schedule-status " + statusTone(item.status)}>{statusLabel(item.status)}</span>
        </div>
        <div className="admin-schedule-event-time"><strong>{timeLabel(item.meetingDate)}</strong><small>{item.durationMinutes} menit</small></div>
        <div className="admin-schedule-event-people">
          <div className="admin-schedule-event-person admin-schedule-event-students">
            <span className="admin-schedule-person-label">SISWA</span>
            <p>{item.studentNames.join(", ") || "Belum ada siswa"}</p>
          </div>
          <div className="admin-schedule-event-person admin-schedule-event-tutor">
            <span className="admin-schedule-person-label">TUTOR</span>
            <p>{item.tutorName}</p>
          </div>
        </div>
        {item.reportStatusVisible ? (
          <div className="admin-session-report-status" aria-label="Status laporan sesi (hanya lihat)">
            <strong>Status laporan sesi · Hanya lihat</strong>
            {item.studentReportStatuses.length ? item.studentReportStatuses.map(student => (
              <div key={student.studentId} className="admin-session-report-student">
                <p>{student.studentName}: {student.status === "submitted" ? "Laporan terkirim" : student.status === "draft" ? "Draft" : "Belum dilaporkan"}</p>
                {student.status === "submitted" ? null : student.backupAvailable ? (
                  <a className="mpin-button" href={`/admin/session-reports/${item.id}/${student.studentId}`}>Isi Laporan (Backup)</a>
                ) : <small className="admin-operations-note">{student.backupBlockReason}</small>}
              </div>
            )) : <p>Belum ada siswa yang ditautkan ke sesi ini.</p>}
          </div>
        ) : null}
        {item.status === "scheduled" && !item.hasAttendance ? <div className="admin-schedule-event-actions"><button type="button" className="mpin-button mpin-button-secondary admin-schedule-action-edit" onClick={() => startEdit(item)} disabled={busy}>Edit</button><button type="button" className="mpin-button mpin-button-secondary admin-schedule-action-delete" onClick={() => { setError(""); setNotice(""); setPendingRemove(item); }} disabled={busy}>Hapus</button></div> : <small className="admin-operations-note">Terkunci · data sesi dipertahankan</small>}
      </article>)}</div> : <div className="admin-operations-empty">Tidak ada kelas pada tanggal ini.</div>}
    </section>
    {error && !formOpen ? <p className="mpin-error" role="alert">{error}</p> : null}
    {notice ? <p className="mpin-message" role="status">{notice}</p> : null}
  </div>;
}
