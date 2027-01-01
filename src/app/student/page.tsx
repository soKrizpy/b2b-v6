import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireStudent } from "@/lib/auth/require-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getBeginToScratchTopicList } from "@/lib/lesson-engine/student";
import { getActiveStudentModule } from "@/lib/student/enrolled-modules";
import { summarizeStudentDashboard } from "@/lib/student/dashboard";
import { getStudentUpcomingMeetings } from "@/lib/student/upcoming-meetings";
import { ProgressBar } from "@/components/ui";
import UpcomingMeetingCard from "@/components/student/upcoming-meeting-card";
import { getMeetingAccessState } from "@/lib/student/meeting-access";
import { StudentHeroCompanionSvg, StudioEmptyIllustration } from "@/components/ui/studio-illustrations";
import { logPerf } from "@/lib/perf-log";

export const dynamic = "force-dynamic";

export default async function StudentHomePage() {
  const started = performance.now();
  let user;
  try {
    ({ user } = await requireStudent());
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/student/login");
    throw error;
  }

  const dataStarted = performance.now();
  const [activeModule, student, upcomingMeetingsRaw] = await Promise.all([
    getActiveStudentModule(user.id),
    (async () => {
      const supabase = await createSupabaseServerClient();
      const { data } = await supabase.from("students").select("full_name").eq("id", user.id).maybeSingle();
      return data;
    })(),
    getStudentUpcomingMeetings(user.id),
  ]);
  const activeModuleId = activeModule ? Number(activeModule.id) : undefined;
  const learning = Number.isSafeInteger(activeModuleId) && (activeModuleId ?? 0) > 0
    ? await getBeginToScratchTopicList(user.id, activeModuleId)
    : { topics: [], totalPublishedTopics: 0 };
  const upcomingMeetings = upcomingMeetingsRaw.slice(0, 3);
  const primaryMeeting = upcomingMeetings.find((meeting) =>
    Boolean(meeting.linkUrl) && getMeetingAccessState(meeting.meetingDate, Date.parse(meeting.serverNow)).kind === "join"
  ) ?? null;
  const summary = summarizeStudentDashboard(learning.topics, learning.totalPublishedTopics);

  logPerf({
    event: "b2b_perf",
    route: "/student",
    phase: "dashboard_data",
    duration_ms: Math.round(performance.now() - dataStarted),
    released_topic_count: summary.totalTopics,
    upcoming_meeting_count: upcomingMeetings.length,
  });
  logPerf({
    event: "b2b_perf",
    route: "/student",
    phase: "server_page_total",
    duration_ms: Math.round(performance.now() - started),
  });

  return (
    <main className="student-dashboard">
      <section className="student-dashboard-hero bento-grid-3" aria-labelledby="student-dashboard-title">
        <div className="student-hero-companion-wrap bento-span-2">
          <StudentHeroCompanionSvg />
          <div className="student-hero-copy-block">
            <p className="student-dashboard-kicker">PETUALANGAN CODING</p>
            <h1 id="student-dashboard-title">Halo, {student?.full_name?.trim() || "Siswa"}!</h1>
            <p>Siap membuat game dan animasi keren hari ini?</p>
            {primaryMeeting ? (
              <div className="student-dashboard-actions">
                <a className="student-dashboard-primary" href={primaryMeeting.linkUrl!} target="_blank" rel="noopener noreferrer">Masuk Kelas</a>
                <a className="student-dashboard-secondary" href="/student/lessons">Lihat Misi</a>
              </div>
            ) : null}
          </div>
        </div>
        <div className="student-dashboard-progress">
          <span className="student-dashboard-progress-label">Progres petualangan</span>
          <strong>{summary.progressPercent}%</strong>
          <ProgressBar value={summary.progressPercent} label="Progres topik selesai" showValueText={false} />
          <small>{summary.completedTopics} dari {summary.totalTopics} misi selesai</small>
        </div>
      </section>

      <div className="student-dashboard-content-grid bento-grid-3">
      <section className="student-upcoming bento-span-2" aria-labelledby="student-upcoming-title">
        <div className="student-upcoming-heading">
          <div>
            <p className="mpin-eyebrow student-section-label">WAKTU BELAJAR</p>
            <h2 id="student-upcoming-title">Kelas Berikutnya</h2>
          </div>
          <span className="student-upcoming-count">{upcomingMeetings.length} jadwal terdekat</span>
        </div>
        {upcomingMeetings.length ? (
          <div className="student-upcoming-grid">
            {upcomingMeetings.map((meeting) => <UpcomingMeetingCard key={meeting.id} meeting={meeting} isPrimaryJoinTarget={meeting.id === primaryMeeting?.id} />)}
          </div>
        ) : (
          <div className="student-upcoming-empty studio-empty-state">
            <StudioEmptyIllustration variant="schedule" />
            <strong>Belum ada jadwal kelas dalam waktu dekat</strong>
            <p>Kalau jadwal kelas sudah dibuat, kamu bisa melihatnya di sini.</p>
          </div>
        )}
      </section>
      <aside className="student-dashboard-shortcuts" aria-labelledby="student-dashboard-shortcuts-title">
        <p className="mpin-eyebrow">RUANG BELAJAR</p>
        <h2 id="student-dashboard-shortcuts-title">Laporan Belajar</h2>
        <p>Lihat rangkuman kegiatan dan perkembangan belajarmu.</p>
        <Link className="student-dashboard-primary student-dashboard-report-link" href="/student/parent-hub">Buka Laporan Belajar</Link>
      </aside>
      </div>
    </main>
  );
}
