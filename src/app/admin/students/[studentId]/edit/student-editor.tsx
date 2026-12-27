"use client";
import { useState, type FormEvent } from "react";
import type { AdminStudentEditorData } from "@/lib/admin/student-editor";
import MpinManager from "../../mpin/mpin-manager";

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
      const response = await fetch(`/api/admin/students/${encodeURIComponent(student.id)}`, {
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
      const response = await fetch(`/api/admin/students/${encodeURIComponent(student.id)}`, {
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
      const response = await fetch(`/api/admin/students/${encodeURIComponent(student.id)}`, {
        method: "POST", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ deactivateAll: true }),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) { setError(result.error || "Modul belum dapat dijeda."); return; }
      setNotice("Semua modul siswa berhasil dijeda."); window.location.reload();
    } catch { setError("Modul belum dapat dijeda. Coba lagi."); }
    finally { setBusy(""); }
  }

  return <div className="mpin-manager">
    <form className="mpin-form" onSubmit={saveProfile}>
      <h2>Informasi siswa</h2>
      <label htmlFor="student-full-name">Nama lengkap</label>
      <input id="student-full-name" value={fullName} onChange={(event) => setFullName(event.target.value)} maxLength={120} required />
      <label htmlFor="student-grade">Kelas / jenjang</label>
      <input id="student-grade" value={grade} onChange={(event) => setGrade(event.target.value)} maxLength={80} />
      <label htmlFor="student-whatsapp">WhatsApp</label>
      <input id="student-whatsapp" value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} maxLength={32} />
      <button className="mpin-button" type="submit" disabled={busy !== "" || !fullName.trim()}>{busy === "profile" ? "Menyimpan..." : "Simpan Data Siswa"}</button>
    </form>
    <section className="mpin-form">
      <h2>MPIN Siswa</h2>
      <p className="mpin-description">Lihat MPIN yang sedang digunakan atau ganti MPIN tanpa mengubah nomor WhatsApp.</p>
      <MpinManager studentId={student.id} enabled={mpinEnabled} />
    </section>
    <section className="mpin-form">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}>
        <div><h2>Daftar modul siswa</h2><p className="mpin-description">Setiap modul memiliki status sendiri. Perubahan satu modul tidak memengaruhi modul lain.</p></div>
        <button className="mpin-button mpin-button-secondary" type="button" onClick={pauseAll} disabled={busy !== "" || !student.modules.some((module) => module.status === "active")}>{busy === "all" ? "Menyimpan..." : "Jeda Semua"}</button>
      </div>
      {student.modules.length === 0 ? <p className="mpin-warning">Belum ada modul yang dipublikasikan.</p> : <div style={{display:"grid",gap:10,marginTop:14}}>
        {student.modules.map((module) => <article className="admin-student-module-row" key={module.id}>
          <div className="admin-student-module-copy"><strong>{module.title}</strong><span className={"admin-student-module-status " + (module.status === "active" ? "is-active" : module.status === "paused" ? "is-paused" : "is-unassigned")}>{module.status === "active" ? "Aktif" : module.status === "paused" ? "Pause" : "Belum terdaftar"}</span></div>
          <button className={"mpin-button admin-student-module-action " + (module.status === "active" ? "is-pause" : "is-activate")} type="button" disabled={busy !== ""} onClick={() => setModuleStatus(module.id, module.status === "active" ? "paused" : "active")}>
            {busy === module.id ? "Menyimpan..." : module.status === "active" ? "Pause" : module.status === "paused" ? "Aktifkan" : "Daftarkan & Aktifkan"}
          </button>
        </article>)}
      </div>}
    </section>
    {notice ? <p className="mpin-message" role="status">{notice}</p> : null}
    {error ? <p className="mpin-error" role="alert">{error}</p> : null}
  </div>;
}