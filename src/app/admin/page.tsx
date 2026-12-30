import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getAdminScheduleCalendar, getAdminIncompleteSessionReportCount } from "@/lib/admin/schedule-calendar";
import OverviewMeetingActions from "./overview-meeting-actions";
import { countAdminStudents } from "@/lib/admin/list-students";
import { getAdminOverviewSummary } from "@/lib/admin/overview-summary";
import Link from "next/link";
import { StudioEmptyIllustration } from "@/components/ui/studio-illustrations";

export const dynamic = "force-dynamic";

function jakartaToday() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
function formatJakartaDate(ymd: string): string {
  return new Date(ymd + "T00:00:00+07:00").toLocaleDateString("id-ID", {
    timeZone: "Asia/Jakarta", weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}
function statusLabel(status: string | null) {
  if (status === "scheduled") return "Terjadwal";
  if (status === "selesai") return "Selesai";
  if (status === "terlewat") return "Terlewat";
  if (status === "cancelled") return "Dibatalkan";
  return "Status perlu diperiksa";
}

export default async function AdminOverviewPage() {
  try { await requireAdmin(); }
  catch (error) { if (error instanceof AuthorizationError) redirect("/admin/login"); throw error; }
  const today = jakartaToday();
  const todayLabel = formatJakartaDate(today);
  const [calendar, studentCount, summary, incompleteSessionCount] = await Promise.all([
    getAdminScheduleCalendar(today.slice(0, 7)),
    countAdminStudents(),
    getAdminOverviewSummary(),
    getAdminIncompleteSessionReportCount(),
  ]);
  const todayClasses = calendar.events.filter((meeting) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(meeting.meetingDate)) === today);
  const metrics = [
    { label: "Siswa aktif", value: studentCount, href: "/admin/students", linkLabel: "Kelola siswa" },
    { label: "Sesi minggu ini", value: summary.weeklySessions, href: "/admin/schedule", linkLabel: "Lihat jadwal" },
    { label: "Tagihan belum lunas", value: summary.unpaidInvoices, href: "/admin/operations/billing", linkLabel: "Kelola tagihan" },
    { label: "Laporan bulanan tertunda", value: summary.monthlyPendingReports, href: "/admin/operations/reports", linkLabel: "Tinjau laporan bulanan" },
    { label: "Sesi belum dilaporkan", value: incompleteSessionCount, href: "/admin/schedule", linkLabel: "Tinjau jadwal" },
  ];
  return <main className="page admin-operations admin-overview-page">
    <header className="admin-operations-header admin-overview-hero">
      <div>
        
        <h1>Beranda</h1>
        <p className="admin-overview-date">{todayLabel}</p>
        <p className="admin-overview-intro">Semua hal penting untuk mengelola kegiatan belajar, dalam satu tempat.</p>
      </div>
      <Link className="mpin-button admin-overview-primary-action" href="/admin/schedule">+ Buat jadwal kelas</Link>
    </header>

    <section className="admin-operations-section admin-overview-summary" aria-labelledby="overview-summary-heading">
      <div className="admin-overview-section-title">
        <div><p className="mpin-eyebrow">SEKILAS OPERASIONAL</p><h2 id="overview-summary-heading">Ringkasan hari ini</h2></div>
      </div>
      <div className="admin-operations-metrics admin-overview-metrics bento-grid-5">
        {metrics.map((metric) => <article className={`admin-operations-metric ${metric.value > 0 && (metric.label === "Sesi belum dilaporkan" || metric.label === "Tagihan belum lunas") ? "bento-priority" : ""}`} key={metric.label}>
          <span>{metric.label}</span>
          <strong>{metric.value.toLocaleString("id-ID")}</strong>
          <Link href={metric.href}>{metric.linkLabel} <span aria-hidden="true">→</span></Link>
        </article>)}
      </div>
    </section>

    <div className="admin-overview-workspace bento-grid-3">
      <section className="admin-operations-section admin-overview-agenda bento-span-2" aria-labelledby="today-classes-heading">
        <div className="admin-operations-section-heading">
          <div><p className="mpin-eyebrow">AGENDA · {todayLabel}</p><h2 id="today-classes-heading">Kelas hari ini</h2></div>
          <span className="admin-operations-live">{todayClasses.length} kelas</span>
        </div>
        {todayClasses.length === 0 ? (
          <div className="admin-operations-empty studio-empty-state" role="status">
            <StudioEmptyIllustration variant="schedule" />
            <p>Belum ada kelas yang dijadwalkan hari ini.</p>
            <Link href="/admin/schedule">Lihat kalender jadwal <span aria-hidden="true">→</span></Link>
          </div>
        ) : (
          <div className="admin-today-class-grid">{todayClasses.map((meeting) => <article className="admin-today-class-card" key={meeting.id}>
            <div className="admin-today-class-heading">
              <div><p className="mpin-eyebrow">KELAS #{meeting.id}</p><h3>{meeting.title}</h3></div>
              <span className="admin-operations-live">{statusLabel(meeting.status)}</span>
            </div>
            <p className="admin-today-class-time">{new Date(meeting.meetingDate).toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" })} · {meeting.durationMinutes} menit</p>
            <p className="admin-today-class-topic">Topik: {meeting.topicTitle || "Belum ditentukan"}</p>
            <dl><div><dt>Tutor</dt><dd>{meeting.tutorName}</dd></div><div><dt>Siswa ({meeting.studentNames.length})</dt><dd>{meeting.studentNames.length ? meeting.studentNames.join(", ") : "Belum ada siswa"}</dd></div></dl>
            <OverviewMeetingActions meetingId={meeting.id} version={meeting.version} meetingDate={meeting.meetingDate} status={meeting.status} hasAttendance={meeting.hasAttendance} linkUrl={meeting.linkUrl} topicId={meeting.topicId} studentReportStatuses={meeting.studentReportStatuses} reportStatusVisible={meeting.reportStatusVisible} />
          </article>)}</div>
        )}
      </section>

      <aside className="admin-overview-shortcuts" aria-labelledby="overview-shortcuts-heading">
        <div>
          <p className="mpin-eyebrow">TINDAKAN CEPAT</p>
          <h2 id="overview-shortcuts-heading">Perlu Perhatian &amp; Aksi Cepat</h2>
        </div>
        <nav aria-label="Tautan perhatian dan aksi cepat">
          <Link href="/admin/schedule">
            <span><strong>Sesi belum dilaporkan</strong><small>Tinjau jadwal dan laporan sesi</small></span>
            <span className="admin-overview-shortcut-arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/admin/operations/billing">
            <span><strong>Tagihan belum lunas</strong><small>Periksa status pembayaran</small></span>
            <span className="admin-overview-shortcut-arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/admin/operations/reports">
            <span><strong>Laporan bulanan tertunda</strong><small>Tinjau laporan operasional</small></span>
            <span className="admin-overview-shortcut-arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/admin/schedule">
            <span><strong>+ Buat jadwal kelas</strong><small>Atur sesi belajar berikutnya</small></span>
            <span className="admin-overview-shortcut-arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/admin/users">
            <span><strong>Kelola pengguna</strong><small>Lihat dan kelola akun</small></span>
            <span className="admin-overview-shortcut-arrow" aria-hidden="true">→</span>
          </Link>
        </nav>
      </aside>
    </div>
  </main>;
}
