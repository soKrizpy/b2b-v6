"use client";
import { useState } from "react";
type ModuleOption = { id: string; title: string; status: "active" | "paused" | null };
export default function StudentModuleControls({ meetingId, studentId, modules }: { meetingId: number; studentId: string; modules: ModuleOption[] }) {
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  async function update(module: ModuleOption) {
    const status = module.status === "active" ? "paused" : "active";
    setBusy(module.id); setMessage("");
    try {
      const response = await fetch(`/api/tutor/students/${encodeURIComponent(studentId)}/modules`, {
        method: "POST", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ meetingId, moduleId: module.id, status }),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) { setMessage(result.error || "Status modul belum dapat disimpan."); return; }
      window.location.reload();
    } catch { setMessage("Status modul belum dapat disimpan. Coba lagi."); }
    finally { setBusy(""); }
  }
  return <section style={{display:"grid",gridTemplateColumns:"minmax(0,1fr)",gap:7,width:"100%",minWidth:360,flex:"1 1 360px",margin:"8px 0",padding:10,border:"1px solid var(--palette-border)",borderRadius:12,background:"var(--palette-surface)"}}>
    <p className="mpin-eyebrow" style={{margin:0}}>MODUL SISWA</p>
    {modules.length === 0 ? <span className="tutor-class-report-note">Belum ada modul yang dipublikasikan.</span> : modules.map((module) => <div key={module.id} style={{display:"grid",gridTemplateColumns:"minmax(150px,1fr) auto",alignItems:"center",gap:10,minWidth:0,fontSize:12}}>
      <span style={{minWidth:150,whiteSpace:"normal",overflowWrap:"anywhere"}}>{module.title} · {module.status === "active" ? "Aktif" : module.status === "paused" ? "Pause" : "Belum terdaftar"}</span>
      <button type="button" className="mpin-button mpin-button-secondary" disabled={busy !== ""} onClick={() => update(module)}>{busy === module.id ? "Menyimpan..." : module.status === "active" ? "Pause" : module.status === "paused" ? "Aktifkan" : "Daftarkan & Aktifkan"}</button>
    </div>)}
    {message ? <span role="alert" className="tutor-class-report-note">{message}</span> : null}
  </section>;
}
