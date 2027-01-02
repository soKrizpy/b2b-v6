"use client";


import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import { useState, type FormEvent } from "react";
import type { AdminTutorAssignment, AssignmentPerson } from "@/lib/admin/tutor-assignments";
import { formatJakartaDate } from "@/lib/date-format";

type Props = {
  tutors: AssignmentPerson[];
  students: AssignmentPerson[];
  assignments: AdminTutorAssignment[];
};

export default function AssignmentManager({ tutors, students, assignments }: Props) {
  const [tutorId, setTutorId] = useState(tutors[0]?.id ?? "");
  const [studentId, setStudentId] = useState(students[0]?.id ?? "");
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setNotice("");
    if (!tutorId || !studentId) { setError("Pilih Tutor dan siswa."); return; }
    setBusyId("create");
    try {
      const response = await fetchWithAdminSessionRecovery("/api/admin/operations/assignments", {
        method: "POST", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tutorId, studentId }),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) { setError(result.error || "Penugasan belum dapat dibuat."); return; }
      setNotice("Penugasan berhasil dibuat. Memuat ulang daftar...");
      window.location.reload();
    } catch { setError("Penugasan belum dapat dibuat. Coba lagi."); }
    finally { setBusyId(""); }
  }

  async function endAssignment(id: string) {
    if (!window.confirm("Akhiri penugasan Tutor ini? Riwayat penugasan tetap disimpan.")) return;
    setError(""); setNotice(""); setBusyId(id);
    try {
      const response = await fetchWithAdminSessionRecovery("/api/admin/operations/assignments", {
        method: "PATCH", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignmentId: id }),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) { setError(result.error || "Penugasan belum dapat diakhiri."); return; }
      setNotice("Penugasan diakhiri. Memuat ulang daftar...");
      window.location.reload();
    } catch { setError("Penugasan belum dapat diakhiri. Coba lagi."); }
    finally { setBusyId(""); }
  }

  return (
    <div className="admin-assignment-workspace">
      <form className="admin-assignment-form" onSubmit={submit}>
        <label>Tambah penugasan aktif</label>
        <div className="admin-assignment-fields">
          <select aria-label="Pilih Tutor" value={tutorId} onChange={(event) => setTutorId(event.target.value)} required>
            {tutors.map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}
          </select>
          <select aria-label="Pilih siswa" value={studentId} onChange={(event) => setStudentId(event.target.value)} required>
            {students.map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}
          </select>
          <button className="mpin-button" type="submit" disabled={busyId !== "" || tutors.length === 0 || students.length === 0}>
            {busyId === "create" ? "Menyimpan..." : "Tugaskan Tutor"}
          </button>
        </div>
        {tutors.length === 0 || students.length === 0 ? <p className="mpin-warning">Data Tutor atau siswa belum tersedia.</p> : null}
      </form>
      {error ? <p className="mpin-error" role="alert">{error}</p> : null}
      {notice ? <p className="mpin-message" role="status">{notice}</p> : null}
      <section className="admin-assignment-list">
        <h2>Riwayat penugasan terbaru</h2>
        {assignments.length === 0 ? <p>Belum ada riwayat penugasan.</p> : assignments.map((item) => (
          <article className="admin-assignment-row" key={item.id}>
            <div>
              <strong>{item.studentName}</strong>
              <span>Tutor: {item.tutorName}</span>
              <small>Dibuat {formatJakartaDate(item.createdAt)}{item.endedAt ? " · Berakhir " + formatJakartaDate(item.endedAt) : ""}</small>
            </div>
            <div className="admin-assignment-row-action">
              <span className={item.status === "active" ? "is-active" : "is-inactive"}>{item.status === "active" ? "Aktif" : "Tidak aktif"}</span>
              {item.status === "active" ? <button type="button" className="mpin-button mpin-button-secondary" disabled={busyId !== ""} onClick={() => endAssignment(item.id)}>{busyId === item.id ? "Memproses..." : "Akhiri"}</button> : null}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
