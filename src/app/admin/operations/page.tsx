import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getOperationsOverview } from "@/lib/admin/operations-overview";

export const dynamic = "force-dynamic";

const groups = [
  {
    id: "classes",
    title: "Kelas & Tutor",
    description: "Kelola sesi belajar, presensi, dan pembagian Tutor.",
    links: [
      { label: "Kelas & Presensi", description: "Daftar sesi, presensi, dan status kelas", href: "/admin/operations/meetings" },
      { label: "Penugasan Tutor", description: "Atur Tutor untuk siswa dan lihat riwayat penugasannya", href: "/admin/operations/assignments" },
    ],
  },
  {
    id: "finance",
    title: "Keuangan & Laporan",
    description: "Kelola tagihan dan evaluasi bulanan keluarga.",
    links: [
      { label: "Invoice & Pembayaran", description: "Tagihan, rincian sesi, dan status pembayaran", href: "/admin/operations/billing" },
      { label: "Laporan Progres Bulanan", description: "Tinjau dan publikasikan laporan bulanan", href: "/admin/operations/reports" },
    ],
  },
  {
    id: "certificates",
    title: "Sertifikat",
    description: "Lihat sertifikat terbit dan periksa nomor verifikasi.",
    links: [
      { label: "Registri Sertifikat", description: "Daftar dan tautan verifikasi sertifikat", href: "/admin/operations/certificates" },
    ],
  },
] as const;

export default async function AdminOperationsPage() {
  try { await requireAdmin(); }
  catch (error) { if (error instanceof AuthorizationError) redirect("/admin/login"); throw error; }

  const overview = await getOperationsOverview();
  const ungroupedMeetings = overview.meetings - overview.scheduledMeetings - overview.completedMeetings;
  const metrics = [
    { label: "Total sesi", value: overview.meetings },
    { label: "Sesi terjadwal", value: overview.scheduledMeetings },
    { label: "Sesi selesai", value: overview.completedMeetings },
    { label: "Tutor aktif", value: overview.activeAssignments },
    { label: "Total invoice", value: overview.invoices },
    { label: "Invoice terkirim", value: overview.issuedInvoices },
  ];

  return <main className="page admin-operations">
    <header className="admin-operations-header">
      <div>
        
        <h1>Operasional</h1>
        <p>Ringkasan aktivitas dan pintasan ke area kerja Admin.</p>
      </div>
    </header>
    <section className="admin-operations-section" aria-labelledby="operations-overview-title">
      <div className="admin-operations-section-heading">
        <div><h2 id="operations-overview-title">Aktivitas operasional</h2></div>
      </div>
      <div className="admin-operations-metrics">{metrics.map((metric) => <article className="admin-operations-metric" key={metric.label}><span>{metric.label}</span><strong>{metric.value.toLocaleString("id-ID")}</strong></article>)}</div>
      {ungroupedMeetings !== 0 ? <p className="admin-operations-metric-note">{ungroupedMeetings > 0 ? `Ada ${ungroupedMeetings.toLocaleString("id-ID")} sesi dengan status lain atau belum dikelompokkan.` : "Jumlah sesi terjadwal dan selesai melebihi total sesi. Periksa kembali data status."}</p> : null}
    </section>
    <section className="admin-operations-section" aria-labelledby="operations-workspaces-title">
      <div className="admin-operations-section-heading">
        <div><h2 id="operations-workspaces-title">Pilih kebutuhan</h2></div>
      </div>
      <div className="admin-operations-module-list admin-operations-workspace-groups">
        {groups.map((group) => <article className="admin-operations-module admin-operations-workspace-group" key={group.id}>
          <div>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
          </div>
          <div className="admin-operations-workspace-links">
            {group.links.map((link) => <Link key={link.href} href={link.href} className="admin-operations-workspace-link">
              <span><strong>{link.label}</strong><small>{link.description}</small></span>
              <span aria-hidden="true">→</span>
            </Link>)}
          </div>
        </article>)}
      </div>
    </section>
  </main>;
}
