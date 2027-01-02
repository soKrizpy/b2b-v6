"use client";
import { useState, type FormEvent } from "react";
import type { AdminStudentEditorData } from "@/lib/admin/student-editor";
import MpinManager from "../mpin/mpin-manager";
import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import { getNextModuleId } from "@/lib/admin/module-progression";

export default function StudentEditor({ student, mpinEnabled }: { student: AdminStudentEditorData; mpinEnabled: boolean }) {
  const [fullName, setFullName] = useState(student.fullName);
  const [grade, setGrade] = useState(student.grade);
  const [whatsapp, setWhatsapp] = useState(student.whatsapp);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy("profile"); setError(""); setNotice("");
    try {
      const response = await fetchWithAdminSessionRecovery(`/api/admin/students/${encodeURIComponent(student.id)}`, {
        method: "PATCH", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fullName, grade, whatsapp }),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) { setError(result.error || "Data siswa belum dapat disimpan."); return; }
      setNotice("Data siswa berhasil diperbarui.");
    } catch { setError("Data siswa belum dapat disimpan. Coba lagi."); }
    finally { setBusy(""); }
  }

  async function setModuleStatus(moduleId: string, status: "active" | "paused") {
    setBusy(moduleId); setError(""); setNotice("");
    try {
      const response = await fetchWithAdminSessionRecovery(`/api/admin/students/${encodeURIComponent(student.id)}`, {
        method: "POST", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ moduleId, status }),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) { setError(result.error || "Status modul belum dapat disimpan."); return; }
      setNotice(status === "active" ? "Modul berhasil diaktifkan." : "Modul berhasil dijeda.");
      window.location.reload();
    } catch { setError("Status modul belum dapat disimpan. Coba lagi."); }
    finally { setBusy(""); }
  }

  async function pauseAll() {
    setBusy("all"); setError(""); setNotice("");
    try {
      const response = await fetchWithAdminSessionRecovery(`/api/admin/students/${encodeURIComponent(student.id)}`, {
        method: "POST", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ deactivateAll: true }),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) { setError(result.error || "Modul belum dapat dijeda."); return; }
      setNotice("Semua modul siswa berhasil dijeda."); window.location.reload();
    } catch { setError("Modul belum dapat dijeda. Coba lagi."); }
    finally { setBusy(""); }
  }

  const inputStyle = { letterSpacing: "normal" as const };
  return <div className="mpin-manager">
    <form className="mpin-form" onSubmit={saveProfile}>
      <h2>Informasi siswa</h2>
      <label htmlFor="student-full-name">Nama lengkap</label>
      <input id="student-full-name" style={inputStyle} value={fullName} onChange={(event) => setFullName(event.target.value)} maxLength={120} required />
      <label htmlFor="student-grade">Kelas / jenjang</label>
      <input id="student-grade" style={inputStyle} value={grade} onChange={(event) => setGrade(event.target.value)} maxLength={80} />
      <label htmlFor="student-whatsapp">WhatsApp</label>
      <input id="student-whatsapp" style={inputStyle} value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} maxLength={32} />
      <button className="mpin-button" type="submit" disabled={busy !== "" || !fullName.trim()}>{busy === "profile" ? "Menyimpan..." : "Simpan Data Siswa"}</button>
    </form>
    <section className="mpin-form">
      <h2>MPIN Siswa</h2>
      <p className="mpin-description">Lihat MPIN yang sedang digunakan atau ganti MPIN tanpa mengubah nomor WhatsApp.</p>
      <MpinManager studentId={student.id} enabled={mpinEnabled} />
    </section>
    <section className="mpin-form">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}>
        <div><h2>Modul belajar aktif</h2><p className="mpin-description">Pilih satu modul aktif untuk siswa. Pergantian modul dilakukan atomik; modul sebelumnya otomatis dijeda dan riwayat belajar tetap tersimpan.</p></div>
        <button className="mpin-button mpin-button-secondary" type="button" onClick={pauseAll} disabled={busy !== "" || student.activeModuleIds.length === 0}>{busy === "all" ? "Menyimpan..." : "Jeda Semua"}</button>
      </div>
      {student.activeModuleIds.length > 1 ? <p className="mpin-warning">Ditemukan lebih dari satu modul aktif lama. Pilih modul yang benar untuk merapikan statusnya.</p> : null}
      {student.activeModuleIds.length === 0 ? <p className="mpin-warning">Siswa belum memiliki modul aktif.</p> : <p className="admin-student-module-status is-active">Aktif: {student.modules.find(module => student.activeModuleIds.includes(module.id))?.title ?? "Modul tidak ditemukan"}</p>}
      <label htmlFor="student-active-module">Ganti modul aktif</label>
      <select id="student-active-module" value={student.activeModuleIds[0] ?? ""} disabled={busy !== "" || student.modules.length === 0}
        onChange={event => { if (event.target.value) void setModuleStatus(event.target.value, "active"); }}>
        <option value="">Pilih modul aktif</option>
        {student.modules.map(module => <option key={module.id} value={module.id}>{module.title}</option>)}
      </select>
      {(() => {
        const current = Number(student.activeModuleIds[0]);
        const nextId = getNextModuleId(current, student.modules.map(module => module.id));
        const next = nextId === null ? null : student.modules.find(module => Number(module.id) === nextId);
        return next ? <button className="mpin-button" type="button" disabled={busy !== "" || !current}
          onClick={() => { if (window.confirm(`Naik level ke ${next.title}? Modul sebelumnya akan dijeda, sementara riwayat belajar tetap tersimpan.`)) void setModuleStatus(String(next.id), "active"); }}>
          {busy === String(next.id) ? "Menyimpan..." : "Naik Level"}
        </button> : null;
      })()}
    </section>
    {notice ? <p className="mpin-message" role="status">{notice}</p> : null}
    {error ? <p className="mpin-error" role="alert">{error}</p> : null}
  </div>;
}