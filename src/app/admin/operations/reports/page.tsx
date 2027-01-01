import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getMonthlyReportWorkspace } from "@/lib/admin/monthly-reports";
import MonthlyReportWorkspace from "./monthly-report-workspace";
export const dynamic = "force-dynamic";
function currentPeriod() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit" }).formatToParts(new Date());
  return (parts.find((part) => part.type === "year")?.value ?? "2026") + "-" + (parts.find((part) => part.type === "month")?.value ?? "12");
}
export default async function AdminMonthlyReportsPage({ searchParams }: { searchParams: Promise<{ period?: string }> }) {
  try { await requireAdmin(); } catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }
  const params = await searchParams;
  const period = typeof params.period === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(params.period) ? params.period : currentPeriod();
  const students = await getMonthlyReportWorkspace(period);
  return <main className="page admin-operations">
    <header className="admin-operations-header"><div><p className="mpin-eyebrow">BITS2BYTES · OPERASIONAL ADMIN</p><h1>Laporan Progres Bulanan</h1><p>Review laporan sesi yang telah dikirim Tutor, susun evaluasi bulanan, lalu publikasikan sebelum invoice dibagikan.</p></div>
      <div className="admin-operations-actions"><Link href="/admin/operations/billing" className="mpin-button mpin-button-secondary">Invoice &amp; Pembayaran</Link><Link href="/admin/operations" className="mpin-button mpin-button-secondary">Operasional</Link></div></header>
    <form method="get" style={{ display: "flex", alignItems: "end", gap: 10, flexWrap: "wrap", margin: "18px 0" }}>
      <label style={{ display: "grid", gap: 6 }}><b>Periode laporan</b><input type="month" name="period" defaultValue={period} style={{ padding: 10, borderRadius: 8, border: "1px solid var(--border, #d1d5db)", background: "var(--card, #fff)", color: "inherit" }} /></label>
      <button className="mpin-button mpin-button-secondary" type="submit">Tampilkan</button>
    </form>
    <section className="admin-operations-metrics admin-reports-metrics">
      <article className="admin-operations-metric"><span>Siswa dengan laporan</span><strong>{students.length}</strong></article>
      <article className="admin-operations-metric"><span>Laporan sesi terkirim</span><strong>{students.reduce((sum, row) => sum + row.sessions.length, 0)}</strong></article>
      <article className="admin-operations-metric"><span>Sudah dipublikasikan</span><strong>{students.filter((row) => row.evaluation?.status === "published").length}</strong></article>
      <article className="admin-operations-metric"><span>Masih draft / kosong</span><strong>{students.filter((row) => row.evaluation?.status !== "published").length}</strong></article>
    </section>
    <MonthlyReportWorkspace students={students} />
    <aside className="admin-operations-note"><strong>Aturan publikasi</strong><p>Hanya laporan sesi yang telah dikirim Tutor yang ditampilkan sebagai sumber. Draf laporan Tutor tidak masuk ke laporan orang tua. Periksa isi ringkasan, kekuatan, dan target sebelum publikasi. Generate hanya mengisi editor sebagai draf; tidak menyimpan atau memublikasikan otomatis.</p></aside>
  </main>;
}
