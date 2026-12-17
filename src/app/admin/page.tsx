import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getAdminScheduleCalendar } from "@/lib/admin/schedule-calendar";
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
    timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric",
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
  const [calendar, studentCount, summary] = await Promise.all([
    getAdminScheduleCalendar(today.slice(0, 7)),
    countAdminStudents(),
    getAdminOverviewSummary(),
  ]);
  const todayClasses = calendar.events.filter((meeting) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(meeting.meetingDate)) === today);
  const metrics = [
    { label: "Siswa aktif", value: studentCount, href: "/admin/students", linkLabel: "Daftar siswa" },
    { label: "Sesi minggu ini", value: summary.weeklySessions, href: "/admin/schedule", linkLabel: "Lihat jadwal" },
    { label: "Tagihan belum lunas", value: summary.unpaidInvoices, href: "/admin/operations/billing", linkLabel: "Kelola tagihan" },
    { label: "Laporan belum selesai", value: summary.incompleteReports, href: "/admin/operations/reports", linkLabel: "Buka laporan" },
  ];
  return <main className="page admin-operations">
    <header className="admin-operations-header"><div><p className="mpin-eyebrow">BITS2BYTES · RUANG ADMIN</p><h1>Beranda</h1><p>Ringkasan siswa aktif, sesi minggu ini, tagihan, dan laporan.</p></div></header>
    <section className="admin-operations-section" aria-label="Ringkasan utama">
      <div className="admin-operations-metrics admin-overview-metrics">{metrics.map((metric) => <article className="admin-operations-metric" key={metric.label}>
        <span>{metric.label}</span><strong>{metric.value.toLocaleString("id-ID")}</strong>
        <Link href={metric.href}>{metric.linkLabel} <span aria-hidden="true">→</span></Link>
      </article>)}</div>
    </section>
    <section className="admin-operations-section" aria-labelledby="today-classes-heading">
      <div className="admin-operations-section-heading"><div><p className="mpin-eyebrow">JADWAL HARI INI · {todayLabel}</p><h2 id="today-classes-heading">Kelas hari ini</h2></div><span className="admin-operations-live">{todayClasses.length} kelas</span></div>
      {todayClasses.length === 0 ? (
        <div className="admin-operations-empty studio-empty-state" role="status">
          <StudioEmptyIllustration variant="schedule" />
          <p>Tidak ada kelas hari ini.</p>
        </div>
      ) :
        <div className="admin-today-class-grid">{todayClasses.map((meeting) => <article className="admin-today-class-card" key={meeting.id}>
          <div className="admin-today-class-heading"><div><p className="mpin-eyebrow">KELAS #{meeting.id}</p><h3>{meeting.title}</h3></div><span className="admin-operations-live">{statusLabel(meeting.status)}</span></div>
          <p className="admin-today-class-time">{new Date(meeting.meetingDate).toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" })} · {meeting.durationMinutes} menit</p>
          <p className="admin-today-class-topic">Topik: {meeting.topicTitle || "Belum ditentukan"}</p>
          <dl><div><dt>Tutor</dt><dd>{meeting.tutorName}</dd></div><div><dt>Siswa ({meeting.studentNames.length})</dt><dd>{meeting.studentNames.length ? meeting.studentNames.join(", ") : "Belum ada siswa"}</dd></div></dl>
          <OverviewMeetingActions meetingId={meeting.id} version={meeting.version} meetingDate={meeting.meetingDate} status={meeting.status} hasAttendance={meeting.hasAttendance} linkUrl={meeting.linkUrl} topicId={meeting.topicId} />
        </article>)}</div>}
      
    </section>
  </main>;
}
