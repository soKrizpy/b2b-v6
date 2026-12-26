"use client";
import { useState, type FormEvent } from "react";
type Tutor = { id: string; name: string; email?: string; whatsapp?: string };
export default function TutorEditor({ tutor }: { tutor: Tutor }) {
  const [fullName, setFullName] = useState(tutor.name);
  const [whatsapp, setWhatsapp] = useState(tutor.whatsapp ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/tutors", { method: "PATCH", cache: "no-store", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tutorId: tutor.id, fullName, whatsapp }) });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) { setError(result.error || "Data Tutor belum dapat disimpan."); return; }
      setNotice("Data Tutor berhasil diperbarui.");
    } catch { setError("Data Tutor belum dapat disimpan. Coba lagi."); }
    finally { setBusy(false); }
  }
  return <form className="mpin-form" onSubmit={save}>
    <label htmlFor="tutor-full-name">Nama lengkap</label>
    <input id="tutor-full-name" value={fullName} onChange={(event) => setFullName(event.target.value)} maxLength={120} required />
    <label htmlFor="tutor-email">Email login</label>
    <input id="tutor-email" value={tutor.email ?? "Belum tersedia"} readOnly />
    <label htmlFor="tutor-whatsapp">WhatsApp</label>
    <input id="tutor-whatsapp" type="tel" value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} maxLength={24} />
    <button className="mpin-button" type="submit" disabled={busy || !fullName.trim()}>{busy ? "Menyimpan..." : "Simpan Data Tutor"}</button>
    {notice ? <p className="mpin-message" role="status">{notice}</p> : null}
    {error ? <p className="mpin-error" role="alert">{error}</p> : null}
  </form>;
}
