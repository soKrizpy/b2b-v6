"use client";


import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Result = { period?: string; generated?: number; skipped_existing?: number; skipped_no_tariff?: number; skipped_no_sessions?: number };
function currentPeriod() {
  const parts = new Intl.DateTimeFormat("en", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit" }).formatToParts(new Date());
  const year = parts.find((part) => part.type === "year")?.value ?? "2026";
  const month = parts.find((part) => part.type === "month")?.value ?? "01";
  return `${year}-${month}`;
}
export default function DraftInvoiceGenerator() {
  const router = useRouter();
  const [monthYear, setMonthYear] = useState(currentPeriod);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function generate() {
    setBusy(true); setError(""); setResult(null);
    try {
      const response = await fetchWithAdminSessionRecovery("/api/admin/operations/billing/drafts", {
        method: "POST", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ monthYear }),
      });
      const payload = await response.json() as { success?: boolean; error?: string; result?: Result };
      if (!response.ok || !payload.success || !payload.result) {
        setError(payload.error || "Draf invoice belum dapat dibuat."); return;
      }
      setResult(payload.result);
      router.refresh();
    } catch {
      setError("Draf invoice belum dapat dibuat. Periksa koneksi lalu coba lagi.");
    } finally { setBusy(false); }
  }

  return <section className="admin-meeting-card" aria-label="Buat draf invoice bulanan">
    <div className="admin-meeting-card-header"><div><p className="mpin-eyebrow">PEMBUATAN INVOICE</p><h2>Buat Draf Bulanan</h2>
      <p>Hanya sesi berstatus Selesai dengan kehadiran Hadir atau Terlambat yang ditagihkan.</p></div></div>
    <div className="admin-tariff-form">
      <label htmlFor="billing-period">Periode invoice</label>
      <input id="billing-period" type="month" value={monthYear} onChange={(event) => setMonthYear(event.target.value)} />
      <button type="button" className="mpin-button" disabled={busy || !/^\d{4}-(0[1-9]|1[0-2])$/.test(monthYear)} onClick={() => void generate()}>
        {busy ? "Memproses..." : "Buat Draf Invoice"}
      </button>
    </div>
    <p className="admin-operations-note">Invoice yang sudah ada tidak akan ditimpa atau dibuat ulang. Siswa tanpa tarif aktif dilewati. Proses aman dijalankan ulang untuk periode yang sama.</p>
    {error ? <p className="mpin-error" role="alert">{error}</p> : null}
    {result ? <p className="mpin-message" role="status">
      Periode {result.period}: {result.generated ?? 0} draf dibuat; {result.skipped_existing ?? 0} dilewati karena invoice sudah ada; {result.skipped_no_tariff ?? 0} dilewati karena tarif belum diatur; {result.skipped_no_sessions ?? 0} tanpa sesi yang dapat ditagihkan.
    </p> : null}
  </section>;
}