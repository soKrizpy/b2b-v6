"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ModuleDeleteButton({ moduleId, moduleTitle }: { moduleId: number; moduleTitle: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function removeModule() {
    if (busy) return;
    const confirmed = window.confirm(
      `Hapus modul "${moduleTitle}"? Jika modul masih memiliki topik, enrollment, jadwal, atau riwayat, sistem hanya akan mengarsipkannya. Data siswa tidak akan ikut dihapus.`,
    );
    if (!confirmed) return;
    setBusy(true); setMessage(""); setError("");
    try {
      const response = await fetch(`/api/admin/modules/${moduleId}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Modul belum dapat dihapus.");
      setMessage(result.message || "Modul berhasil diproses.");
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Terjadi kesalahan.");
    } finally {
      setBusy(false);
    }
  }

  return <div style={{ display: "grid", justifyItems: "end", gap: 6 }}>
    <button type="button" onClick={removeModule} disabled={busy}
      style={{ border: "1px solid #dc2626", color: "#b91c1c", background: "transparent", borderRadius: 9, padding: "9px 12px", fontWeight: 600, cursor: busy ? "not-allowed" : "pointer" }}>
      {busy ? "Memproses..." : "Hapus / Arsipkan Modul"}
    </button>
    {error && <p role="alert" className="mpin-error">{error}</p>}
    {message && <p role="status" aria-live="polite" className="mpin-message">{message}</p>}
  </div>;
}
