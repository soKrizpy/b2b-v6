"use client";

import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import Link from "next/link";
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
      const response = await fetchWithAdminSessionRecovery("/api/admin/tutors", { method: "PATCH", cache: "no-store", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tutorId: tutor.id, fullName, whatsapp }) });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) { setError(result.error || "Data Tutor belum dapat disimpan."); return; }
      setNotice("Data Tutor berhasil diperbarui.");
    } catch { setError("Data Tutor belum dapat disimpan. Coba lagi."); }
    finally { setBusy(false); }
  }
  const inputStyle = { letterSpacing: "normal" as const };
  return <form className="mpin-form" onSubmit={save}>
    <label htmlFor="tutor-full-name">Nama lengkap</label>
    <input id="tutor-full-name" style={inputStyle} value={fullName} onChange={(event) => setFullName(event.target.value)} maxLength={120} required />
    <label htmlFor="tutor-email">Email login</label>
    <input id="tutor-email" style={{ ...inputStyle, background: "var(--v6-color-surface-muted, #F1F5F9)", color: "var(--v6-color-text-muted, #64748B)", cursor: "default", opacity: 1 }} value={tutor.email ?? "Belum tersedia"} readOnly aria-readonly="true" />
    <label htmlFor="tutor-whatsapp">WhatsApp</label>
    <input id="tutor-whatsapp" type="tel" style={inputStyle} value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} maxLength={24} />
    <button className="mpin-button" type="submit" disabled={busy || !fullName.trim()}>{busy ? "Menyimpan..." : "Simpan Data Tutor"}</button>
    <Link className="mpin-button mpin-button-secondary" href="/admin/users/tutors" aria-disabled={busy} tabIndex={busy ? -1 : 0}>Batal</Link>
    {notice ? <p className="mpin-message" role="status">{notice}</p> : null}
    {error ? <p className="mpin-error" role="alert">{error}</p> : null}
  </form>;
}