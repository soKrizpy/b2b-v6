import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireStudent } from "@/lib/auth/require-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getBeginToScratchTopicList } from "@/lib/lesson-engine/student";
import { getStudentNextStep, summarizeStudentDashboard } from "@/lib/student/dashboard";
import { getStudentUpcomingMeetings } from "@/lib/student/upcoming-meetings";
import { ProgressBar } from "@/components/ui";
import { logPerf } from "@/lib/perf-log";

export const dynamic = "force-dynamic";

const meetingDate = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
const meetingTime = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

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
  const [learning, student, upcomingMeetingsRaw] = await Promise.all([
    getBeginToScratchTopicList(user.id),
    (async () => {
      const supabase = await createSupabaseServerClient();
      const { data } = await supabase.from("students").select("full_name").eq("id", user.id).maybeSingle();
      return data;
    })(),
    getStudentUpcomingMeetings(user.id),
  ]);
  const upcomingMeetings = upcomingMeetingsRaw.slice(0, 3);
  const summary = summarizeStudentDashboard(learning.topics);
  const nextStep = getStudentNextStep(summary);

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
      <section className="student-dashboard-hero" aria-labelledby="student-dashboard-title">
        <div>
          <p className="student-dashboard-kicker">BITS2BYTES · AREA SISWA</p>
          <h1 id="student-dashboard-title">Halo, {student?.full_name?.trim() || "Siswa"}!</h1>
          <p>Siap melanjutkan petualangan coding-mu hari ini?</p>
        </div>
        <div className="student-dashboard-progress">
          <span>PROGRES UTAMA</span>
          <strong>{summary.progressPercent}%</strong>
          <ProgressBar
            value={summary.progressPercent}
            label="Progres topik selesai"
            showValueText={false}
          />
          <small>
            {summary.completedTopics} dari {summary.totalTopics} topik selesai
          </small>
        </div>
      </section>

      <section className="student-next-step-card v6-card v6-card--highlight v6-card--md" aria-labelledby="student-next-step-title">
        <div className="student-next-step-copy">
          <p className="mpin-eyebrow">LANGKAH BERIKUTNYA</p>
          <h2 id="student-next-step-title">{nextStep.title}</h2>
          <p>{nextStep.description}</p>
        </div>
        <Link className="v6-btn v6-btn--primary v6-btn--lg student-next-step-cta" href={nextStep.href}>
          {nextStep.actionLabel} →
        </Link>
      </section>

      <section className="student-upcoming" aria-labelledby="student-upcoming-title">
        <div className="student-upcoming-heading">
          <div>
            <p className="mpin-eyebrow">AGENDA BELAJAR</p>
            <h2 id="student-upcoming-title">Jadwal Mendatang</h2>
          </div>
          <span className="student-upcoming-count">{upcomingMeetings.length} dari 3 jadwal</span>
        </div>

        {upcomingMeetings.length ? (
          <div className="student-upcoming-grid">
            {upcomingMeetings.map((meeting) => (
              <article className="student-upcoming-card" key={meeting.id}>
                <div className="student-upcoming-date">
                  <span>{meetingDate.format(new Date(meeting.meetingDate))}</span>
                  <strong>
                    <time dateTime={meeting.meetingDate}>{meetingTime.format(new Date(meeting.meetingDate))} WIB</time>
                  </strong>
                </div>
                <h3>{meeting.title}</h3>
                <div className="student-upcoming-meta">
                  <span>{meeting.tutorName}</span>
                  <span>{meeting.durationMinutes} menit</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="student-upcoming-empty">
            Belum ada jadwal kelas mendatang. Jadwal berikutnya akan muncul di sini setelah dibuat oleh Admin.
          </div>
        )}
      </section>
    </main>
  );
}
