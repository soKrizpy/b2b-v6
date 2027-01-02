"use client";


import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import { useEffect, useRef, useState } from "react";

type ApiPayload = { signatureUrl?: string | null; error?: string; success?: boolean };

export default function CertificateSignaturePanel() {
  const [signatureUrl, setSignatureUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function refresh() {
    setLoading(true);
    try {
      const response = await fetchWithAdminSessionRecovery("/api/admin/certificate-signature", { cache: "no-store" });
      const payload = await response.json() as ApiPayload;
      if (!response.ok) throw new Error(payload.error || "Gagal memuat tanda tangan.");
      setSignatureUrl(payload.signatureUrl ?? null);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Gagal memuat tanda tangan.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void refresh(); }, []);

  async function save() {
    const file = inputRef.current?.files?.[0];
    if (!file) {
      setMessage("Pilih file PNG atau WebP terlebih dahulu.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const body = new FormData();
      body.set("signature", file);
      const response = await fetchWithAdminSessionRecovery("/api/admin/certificate-signature", { method: "POST", body });
      const payload = await response.json() as ApiPayload;
      if (!response.ok) throw new Error(payload.error || "Tanda tangan gagal disimpan.");
      setSignatureUrl(payload.signatureUrl ?? null);
      setMessage("Tanda tangan berhasil disimpan.");
      if (inputRef.current) inputRef.current.value = "";
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Tanda tangan gagal disimpan.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!window.confirm("Hapus tanda tangan Admin dari sertifikat?")) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await fetchWithAdminSessionRecovery("/api/admin/certificate-signature", { method: "DELETE" });
      const payload = await response.json() as ApiPayload;
      if (!response.ok) throw new Error(payload.error || "Tanda tangan gagal dihapus.");
      setSignatureUrl(null);
      setMessage("Tanda tangan berhasil dihapus.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Tanda tangan gagal dihapus.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="admin-operations-note admin-certificate-signature-panel" aria-labelledby="certificate-signature-heading">
      <strong id="certificate-signature-heading">Tanda tangan sertifikat</strong>
      <p>Unggah tanda tangan Admin berformat PNG atau WebP (maksimal 1 MB). Latar transparan disarankan.</p>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        {loading ? <span>Memuat tanda tangan…</span> : signatureUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={signatureUrl} alt="Pratinjau tanda tangan Admin saat ini" style={{ width: 220, height: 84, objectFit: "contain", border: "1px solid #D7DFE9", borderRadius: 8, background: "#fff", padding: 8 }} />
        ) : <span style={{ color: "#64748B" }}>Belum ada tanda tangan yang diunggah.</span>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <input ref={inputRef} type="file" accept="image/png,image/webp,.png,.webp" aria-label="Pilih tanda tangan PNG atau WebP" disabled={busy} />
          <button type="button" className="mpin-button" onClick={() => void save()} disabled={busy}>{busy ? "Menyimpan…" : signatureUrl ? "Ganti" : "Simpan"}</button>
          {signatureUrl ? <button type="button" className="mpin-button mpin-button-secondary" onClick={() => void remove()} disabled={busy}>Hapus</button> : null}
        </div>
      </div>
      {message ? <p role="status" aria-live="polite">{message}</p> : null}
    </section>
  );
}
