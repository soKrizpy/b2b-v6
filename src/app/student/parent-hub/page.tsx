import Link from "next/link";
import { redirect } from "next/navigation";
import { formatJakartaDate } from "@/lib/date-format";
import { AuthorizationError, requireStudent } from "@/lib/auth/require-admin";
import { getBeginToScratchTopicList } from "@/lib/lesson-engine/student";
import { SCRATCH_BEGINNER_MODULE_ID } from "@/lib/constants/curriculum";
import { getStudentEnrolledModules } from "@/lib/student/enrolled-modules";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { addParentHubModuleContext, attachParentHubProjectReviews, buildParentHubAttendance, buildParentHubFinalBossSummary, filterParentHubStudentRows, filterPublishedParentHubReports, filterSubmittedParentHubReports } from "@/lib/student/parent-hub";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";
import { logPerf } from "@/lib/perf-log";
import { StudioEmptyIllustration } from "@/components/ui/studio-illustrations";

export const dynamic = "force-dynamic";

function safeHttpUrl(value: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export default async function StudentParentHubPage() {
  let user;
  try {
    ({ user } = await requireStudent());
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/akses-ditolak");
    throw error;
  }

  const enrolledModules = await getStudentEnrolledModules(user.id);
  const orderedModules = enrolledModules.slice().sort((a, b) => (a.status === b.status ? 0 : a.status === "active" ? -1 : 1));
  const moduleLists = orderedModules.length
    ? await Promise.all(orderedModules.map((module) => getBeginToScratchTopicList(user.id, Number(module.id))))
    : [await getBeginToScratchTopicList(user.id, SCRATCH_BEGINNER_MODULE_ID)];
  const primaryModule = moduleLists.find((item) => item.topics.length > 0)?.module ?? moduleLists[0].module;
  const moduleTitle = moduleLists.filter((item) => item.topics.length > 0).length > 1
    ? moduleLists.filter((item) => item.topics.length > 0).map((item) => item.module.title).join(" · ")
    : primaryModule.title;
  const data = {
    module: { ...primaryModule, title: moduleTitle },
    topics: addParentHubModuleContext(moduleLists),
  };
  const topicIds = data.topics.map((topic) => Number(topic.id)).filter(Number.isSafeInteger);
  const admin = createSupabaseAdminClient();
  const operational = isOperationalLessonEngineEnabled();

  // Session reports are a separate Parent Hub history: do not scope them to
  // released Quest Map topics, because a submitted report must remain visible
  // even when its topic release event is missing or the topic is later hidden.
  const reportsStartedAt = performance.now();
  const reportsTable = operational ? "session_reports" : "stage3_test_session_reports";
  const reportsSelect = operational
    ? "id,meeting_id,topic_id,session_date,topic,taught_content,evaluation,tutor_note,submitted_at,status"
    : "id,meeting_id,topic_id,taught_content,evaluation,tutor_note,submitted_at,status,topics(title)";
  const { data: submittedReportRows, error: reportsError } = await admin
    .from(reportsTable)
    .select(reportsSelect as "*")
    .eq("student_id", user.id)
    .eq("status", "submitted")
    .not("submitted_at", "is", null)
    .order("submitted_at", { ascending: false })
    .limit(100);
  if (reportsError) throw new Error("Unable to load Parent Hub tutor reports.");
  const submittedReports = (submittedReportRows ?? []).map((report) => {
    // The isolated Stage 3 table stores topic_id but has no denormalized
    // topic/session_date columns. Resolve the title through its topics FK.
    const topicRelation = (report as unknown as { topics?: { title?: string } | null }).topics;
    const operationalTopic = (report as unknown as { topic?: unknown }).topic;
    return {
      ...report,
      topic: typeof operationalTopic === "string" && operationalTopic.trim()
        ? operationalTopic
        : topicRelation?.title ?? null,
    };
  });
  const visibleSubmittedReports = filterSubmittedParentHubReports(submittedReports);
  logPerf({
    event: "b2b_perf", route: "/student/parent-hub", phase: "submitted_session_reports",
    duration_ms: Math.round(performance.now() - reportsStartedAt),
    report_rows: submittedReports.length,
  });

  let projectHistory: ReturnType<typeof attachParentHubProjectReviews> = [];

  if (topicIds.length) {
    const historyStartedAt = performance.now();
    const [submissionsResult, reviewsResult] = await Promise.all([
      admin.from(operational ? "lesson_engine_project_submissions" : "stage4_test_project_submissions")
        .select("id,topic_id,version,submission_url,submission_note,submitted_at")
        .eq("student_id", user.id).in("topic_id", topicIds)
        .order("submitted_at", { ascending: false }).limit(100),
      admin.from(operational ? "lesson_engine_project_reviews" : "stage4_test_project_reviews")
        .select("submission_version_id,decision,feedback,reviewed_at")
        .eq("student_id", user.id).in("topic_id", topicIds)
        .order("reviewed_at", { ascending: false }).limit(100),
    ]);
    if (submissionsResult.error || reviewsResult.error) {
      throw new Error("Unable to load Parent Hub project history.");
    }
    logPerf({
      event: "b2b_perf", route: "/student/parent-hub", phase: "project_history_queries",
      duration_ms: Math.round(performance.now() - historyStartedAt),
      submission_rows: submissionsResult.data?.length ?? 0,
      review_rows: reviewsResult.data?.length ?? 0,
    });
    projectHistory = attachParentHubProjectReviews(
      (submissionsResult.data ?? []).map((row) => ({
        id: String(row.id),
        topic_id: Number(row.topic_id),
        version: Number(row.version),
        submission_url: typeof row.submission_url === "string" ? row.submission_url : null,
        submission_note: typeof row.submission_note === "string" ? row.submission_note : null,
        submitted_at: String(row.submitted_at),
      })),
      (reviewsResult.data ?? []).map((row) => ({
        submission_version_id: String(row.submission_version_id),
        decision: String(row.decision),
        feedback: String(row.feedback ?? ""),
        reviewed_at: String(row.reviewed_at),
      })),
    );
  }


  // Attendance is counted only after an Admin has explicitly recorded it.
  // The student_id filter is applied at the query boundary and rechecked in the helper.
  const attendanceRowsResult = await admin.from("meeting_students")
    .select("meeting_id,student_id,attendance_status,attendance_recorded_at")
    .eq("student_id", user.id)
    .not("attendance_recorded_at", "is", null)
    .limit(1000);
  if (attendanceRowsResult.error) throw new Error("Unable to load Parent Hub attendance.");
  const safeAttendanceRows = filterParentHubStudentRows(attendanceRowsResult.data ?? [], user.id);
  const attendanceMeetingIds = [...new Set(safeAttendanceRows.map((row) => Number(row.meeting_id)).filter(Number.isSafeInteger))];
  const attendanceMeetingsResult = attendanceMeetingIds.length
    ? await admin.from("meetings").select("id,title,meeting_date,completion_status,deleted_at")
        .in("id", attendanceMeetingIds).lte("meeting_date", new Date().toISOString())
        .not("completion_status", "in", '("cancelled","soft_deleted")').is("deleted_at", null)
    : { data: [], error: null };
  if (attendanceMeetingsResult.error) throw new Error("Unable to load Parent Hub attendance meetings.");
  const attendance = buildParentHubAttendance(safeAttendanceRows, attendanceMeetingsResult.data ?? []);

  const { data: monthlyReportRows, error: monthlyReportsError } = await admin.from("monthly_evaluations")
    .select("student_id,period,summary,status,published_at")
    .eq("student_id", user.id).eq("status", "published")
    .order("period", { ascending: false }).limit(24);
  if (monthlyReportsError) throw new Error("Unable to load published monthly reports.");
  const publishedMonthlyReports = filterPublishedParentHubReports(monthlyReportRows ?? [], user.id);

  const { data: certificateRows, error: certificatesError } = await admin.from("certificates")
    .select("student_id,module_id,score,tier,certificate_number,issued_at,verification_token")
    .eq("student_id", user.id)
    .order("issued_at", { ascending: false }).limit(100);
  if (certificatesError) throw new Error("Unable to load Parent Hub certificates.");
  const safeCertificates = filterParentHubStudentRows(certificateRows ?? [], user.id);

  const activeModules = enrolledModules.filter((module) => module.status === "active");
  const activeModuleIds = activeModules.map((module) => Number(module.id)).filter(Number.isSafeInteger);
  const assessmentsResult = activeModuleIds.length
    ? await admin.from("module_assessments").select("id,module_id,title").in("module_id", activeModuleIds).limit(100)
    : { data: [], error: null };
  if (assessmentsResult.error) throw new Error("Unable to load active-module Final Boss assessments.");
  const assessmentIds = (assessmentsResult.data ?? []).map((assessment) => Number(assessment.id)).filter(Number.isSafeInteger);
  const finalBossAttemptsResult = assessmentIds.length
    ? await admin.from("module_assessment_attempts")
        .select("student_id,assessment_id,attempt_number,score,best_score,submitted_at")
        .eq("student_id", user.id).in("assessment_id", assessmentIds)
        .order("submitted_at", { ascending: false }).limit(500)
    : { data: [], error: null };
  if (finalBossAttemptsResult.error) throw new Error("Unable to load Parent Hub Final Boss attempts.");
  const finalBossModules = buildParentHubFinalBossSummary(
    activeModules.map((module) => ({ id: module.id, title: module.title })),
    assessmentsResult.data ?? [],
    finalBossAttemptsResult.data ?? [],
    user.id,
  );

  const completedTopicCount = data.topics.filter((topic) => topic.status === "Evaluasi selesai").length;
  const waitingTutorCount = data.topics.filter((topic) => topic.hasSubmission && topic.reportStatus !== "submitted").length;
  const approvedVersionCount = projectHistory.filter((project) => project.review?.decision === "approved").length;
  const revisionVersionCount = projectHistory.filter((project) => project.review?.decision === "revision_requested").length;

  const projectsByTopic = new Map<number, typeof projectHistory>();
  for (const project of projectHistory) {
    const rows = projectsByTopic.get(project.topic_id) ?? [];
    rows.push(project);
    projectsByTopic.set(project.topic_id, rows);
  }

  const completionPercent = data.topics.length
    ? Math.round((completedTopicCount / data.topics.length) * 100)
    : 0;

  return (
    <main className="page student-parent-hub">
      <header className="parent-hub-header">
        <div>
          <p className="mpin-eyebrow">BITS2BYTES · LAPORAN BELAJAR</p>
          <h1>Perkembangan Belajar</h1>
          <p>Ringkasan perjalanan belajar, masukan Tutor, dan karya yang sudah dibuat.</p>
        </div>
      </header>

      <section className="parent-hub-overview" aria-label="Ringkasan belajar">
        <div className="parent-hub-overview-copy">
          <span className="parent-hub-overline">MODUL PEMBELAJARAN</span>
          <h2>{data.module.title}</h2>
          <p>{data.topics.length} topik dalam perjalanan belajar ini.</p>
        </div>
        <div className="parent-hub-completion">
          <div className="parent-hub-completion-label">
            <span>Topik selesai</span>
            <strong>{completedTopicCount} <small>/ {data.topics.length}</small></strong>
          </div>
          <div
            className="parent-hub-progress-track"
            role="progressbar"
            aria-label="Progres penyelesaian topik"
            aria-valuemin={0}
            aria-valuemax={data.topics.length}
            aria-valuenow={completedTopicCount}
          >
            <span style={{ width: completionPercent + "%" }} />
          </div>
          <small>{completionPercent}% dari seluruh topik telah selesai dievaluasi</small>
        </div>
      </section>

      <section className="parent-hub-stats" aria-label="Ringkasan perkembangan">
        {[
          { label: "Topik selesai", value: String(completedTopicCount), note: "Evaluasi tuntas" },
          { label: "Menunggu Tutor", value: String(waitingTutorCount), note: "Laporan sesi" },
          { label: "Proyek disetujui", value: String(approvedVersionCount), note: "Versi proyek" },
          { label: "Perlu revisi", value: String(revisionVersionCount), note: "Masukan Tutor" },
        ].map((item) => (
          <article className="parent-hub-stat" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <small>{item.note}</small>
          </article>
        ))}
      </section>

      <section className="parent-hub-section" aria-label="Laporan Sesi Tutor">
        <div className="parent-hub-section-heading">
          <div>
            <p className="mpin-eyebrow">CATATAN PERKEMBANGAN</p>
            <h2>Laporan Sesi Tutor</h2>
            <p>Masukan Tutor setelah sesi belajar berlangsung.</p>
          </div>
          <span className="parent-hub-count">{visibleSubmittedReports.length} laporan</span>
        </div>
        {visibleSubmittedReports.length === 0 ? (
          <div className="studio-empty-state">
            <StudioEmptyIllustration variant="reports" />
            <p>Belum ada laporan sesi yang dikirim Tutor.</p>
          </div>
        ) : (
          <div className="parent-hub-report-list">
            {visibleSubmittedReports.map((report) => {
              const evaluation = report.evaluation && typeof report.evaluation === "object"
                ? report.evaluation as Record<string, unknown> : {};
              const reportTopic = typeof report.topic === "string" && report.topic.trim()
                ? report.topic : "Materi #" + report.topic_id;
              return (
                <article className="parent-hub-report" key={String(report.id)}>
                  <div className="parent-hub-report-heading">
                    <div>
                      <span className="parent-hub-overline">SESI TUTOR · TERKIRIM</span>
                      <h3>{reportTopic}</h3>
                    </div>
                    <div className="parent-hub-report-dates">
                      {typeof report.session_date === "string" && report.session_date && (
                        <span>Tanggal pertemuan <time dateTime={report.session_date}>{formatJakartaDate(report.session_date)}</time></span>
                      )}
                      <span>Tanggal dikirim <time dateTime={String(report.submitted_at)}>{formatJakartaDate(String(report.submitted_at))}</time></span>
                    </div>
                  </div>
                  {typeof report.taught_content === "string" && report.taught_content.trim() && (
                    <p className="parent-hub-report-content">{report.taught_content}</p>
                  )}
                  <div className="parent-hub-tutor-note">
                    <strong>Catatan Tutor</strong>
                    <p>{typeof report.tutor_note === "string" && report.tutor_note.trim()
                      ? report.tutor_note : "Tidak ada catatan tertulis."}</p>
                  </div>
                  <details className="parent-hub-disclosure">
                    <summary>Lihat penilaian kompetensi</summary>
                    <div className="parent-hub-rating-list">
                      {([
                        ["participation", "Keaktifan"],
                        ["problem_solving", "Pemecahan Masalah"],
                        ["understanding", "Pemahaman Materi"],
                        ["creativity", "Kreativitas"],
                        ["independence", "Kemandirian"],
                      ] as const).map(([key, label]) => {
                        const rawScore = evaluation[key];
                        const score = typeof rawScore === "number" && Number.isFinite(rawScore) && rawScore >= 1 && rawScore <= 5
                          ? Math.round(rawScore) : null;
                        return (
                          <div className="parent-hub-rating-row" key={key}>
                            <span>{label}</span>
                            {score === null ? <span className="parent-hub-muted">Belum dinilai</span> : (
                              <span className="parent-hub-stars" aria-label={score + " dari 5 bintang"}>
                                {"★".repeat(score)}{"☆".repeat(5 - score)} <small>({score}/5)</small>
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </details>
                </article>
              );
            })}
          </div>
        )}
      </section>


      <section className="parent-hub-section" aria-label="Ringkasan Kehadiran Siswa">
        <div className="parent-hub-section-heading"><div><p className="mpin-eyebrow">KEHADIRAN</p><h2>Ringkasan Kehadiran Siswa</h2><p>Rekap pertemuan yang presensinya sudah dicatat.</p></div></div>
        <div className="parent-hub-stats">
          {[
            { label: "Hadir", value: attendance.totals.hadir },
            { label: "Telat", value: attendance.totals.telat },
            { label: "Absen", value: attendance.totals.absen },
          ].map((item) => <article className="parent-hub-stat" key={item.label}><span>{item.label}</span><strong>{item.value}</strong></article>)}
        </div>
        {attendance.recent.length ? <div className="parent-hub-report-list">
          {attendance.recent.map((item) => <article className="parent-hub-report" key={item.meetingId}>
            <div className="parent-hub-report-heading"><h3>{item.title}</h3><span>{item.status === "hadir" ? "Hadir" : item.status === "telat" ? "Telat" : "Absen"}</span></div>
            <time>{formatJakartaDate(item.meetingDate)}</time>
          </article>)}
        </div> : <div className="studio-empty-state"><p>Belum ada riwayat kehadiran yang tercatat.</p></div>}
      </section>

      <section className="parent-hub-section" aria-label="Laporan Belajar Bulanan">
        <div className="parent-hub-section-heading"><div><p className="mpin-eyebrow">LAPORAN BULANAN</p><h2>Laporan Belajar Bulanan</h2><p>Hanya laporan yang telah dipublikasikan.</p></div><span className="parent-hub-count">{publishedMonthlyReports.length} laporan</span></div>
        {publishedMonthlyReports.length ? <div className="parent-hub-report-list">
          {publishedMonthlyReports.map((report) => <article className="parent-hub-report" key={report.period}>
            <div className="parent-hub-report-heading"><h3>Periode {report.period}</h3><time>{report.published_at ? formatJakartaDate(report.published_at) : "Tanggal tidak tersedia"}</time></div>
            <p>{report.summary?.trim() || "Tidak ada ringkasan tertulis."}</p>
            <p className="parent-hub-muted">Tautan berbagi aman tidak tersedia pada riwayat ini.</p>
          </article>)}
        </div> : <div className="studio-empty-state"><p>Belum ada laporan bulanan yang dipublikasikan.</p></div>}
      </section>

      <section className="parent-hub-section" aria-label="Riwayat Sertifikat">
        <div className="parent-hub-section-heading"><div><p className="mpin-eyebrow">PENCAPAIAN</p><h2>Riwayat Sertifikat</h2><p>Sertifikat yang telah diterbitkan untuk akun siswa ini.</p></div><span className="parent-hub-count">{safeCertificates.length} sertifikat</span></div>
        {safeCertificates.length ? <div className="parent-hub-report-list">
          {safeCertificates.map((certificate) => <article className="parent-hub-report" key={certificate.certificate_number}>
            <div className="parent-hub-report-heading"><div><h3>{certificate.certificate_number}</h3><span>{certificate.tier} · {certificate.score}/100</span></div><time>{formatJakartaDate(certificate.issued_at)}</time></div>
            {typeof certificate.verification_token === "string" && certificate.verification_token.trim()
              ? <Link href={"/verify/certificate/" + encodeURIComponent(certificate.verification_token)}>Verifikasi sertifikat</Link>
              : <p className="parent-hub-muted">Tautan verifikasi tidak tersedia.</p>}
          </article>)}
        </div> : <div className="studio-empty-state"><p>Belum ada sertifikat yang diterbitkan.</p></div>}
      </section>

      <section className="parent-hub-section" aria-label="Ringkasan Final Boss">
        <div className="parent-hub-section-heading"><div><p className="mpin-eyebrow">TANTANGAN MODUL</p><h2>Ringkasan Pencapaian Final Boss</h2><p>Rekap percobaan pada modul yang sedang aktif.</p></div></div>
        {finalBossModules.length ? <div className="parent-hub-report-list">
          {finalBossModules.map((module) => <article className="parent-hub-report" key={module.id}>
            <div className="parent-hub-report-heading"><h3>{module.title}</h3><span>{module.status}</span></div>
            <div className="parent-hub-detail-grid"><div><small>JUMLAH PERCOBAAN</small><p>{module.status === "Belum tersedia" ? "—" : module.attempts}</p></div><div><small>NILAI TERBAIK</small><p>{module.status === "Belum tersedia" ? "Belum tersedia" : module.bestScore === null ? "Belum ada nilai" : module.bestScore + "/100"}</p></div></div>
            {module.latestSubmittedAt && <small>Percobaan terakhir: {formatJakartaDate(module.latestSubmittedAt)}</small>}
          </article>)}
        </div> : <div className="studio-empty-state"><p>Belum ada modul aktif untuk ringkasan Final Boss.</p></div>}
      </section>

      <section className="parent-hub-section parent-hub-topics" aria-label="Perkembangan per topik">
        <div className="parent-hub-section-heading">
          <div>
            <p className="mpin-eyebrow">JEJAK PEMBELAJARAN</p>
            <h2>Perkembangan per Topik</h2>
            <p>Pilih topik untuk melihat progres, hasil kuis, dan riwayat proyek.</p>
          </div>
          <span className="parent-hub-count">{data.topics.length} topik</span>
        </div>
        {data.topics.length === 0 ? (
          <div className="studio-empty-state">
            <StudioEmptyIllustration variant="modules" />
            <p>Belum ada topik yang tersedia untuk siswa ini.</p>
          </div>
        ) : (
          <div className="parent-hub-topic-list">
            {data.topics.map((topic) => {
              const topicProjects = projectsByTopic.get(Number(topic.id)) ?? [];
              const evaluation = topic.tutorEvaluation as Record<string, unknown> | null;
              return (
                <article className="parent-hub-topic" key={topic.id}>
                  <div className="parent-hub-topic-main">
                    <span className="parent-hub-topic-number">TOPIK {topic.order_index + 1}</span>
                    <div className="parent-hub-topic-title">
                      <h3>{topic.title}</h3>
                      <span>{topic.moduleTitle} · {topic.status}</span>
                    </div>
                    <div className="parent-hub-topic-quick">
                      <div><small>TAHAP</small><strong>{topic.stageCount}/6</strong></div>
                      <div><small>NILAI TERBAIK</small><strong>{topic.bestScore === null ? "—" : topic.bestScore + "/100"}</strong></div>
                      <div><small>PROYEK</small><strong>{topic.hasSubmission ? "Terkumpul" : "Belum ada"}</strong></div>
                    </div>
                  </div>
                  <details className="parent-hub-disclosure parent-hub-topic-details">
                    <summary>Lihat detail topik</summary>
                    <div className="parent-hub-topic-detail-body">
                      <div className="parent-hub-detail-grid">
                        <div><small>PROGRES BELAJAR</small><p>{topic.stageCount} dari 6 tahap · {topic.status}</p></div>
                        <div><small>LAPORAN TUTOR</small><p>{topic.reportStatus === "submitted" ? "Sudah dikirim" : topic.hasSubmission ? "Menunggu laporan Tutor" : "Belum ada laporan"}</p></div>
                        <div><small>KESEMPATAN KUIS</small><p>{topic.attemptCount} dari 2 kesempatan digunakan</p></div>
                      </div>

                      {topic.reportStatus === "submitted" && (topic.tutorNote || evaluation) && (
                        <section className="parent-hub-topic-feedback">
                          <h4>Penilaian Tutor</h4>
                          {([
                            ["participation", "Keaktifan"],
                            ["problem_solving", "Pemecahan Masalah"],
                            ["understanding", "Pemahaman Materi"],
                            ["creativity", "Kreativitas"],
                            ["independence", "Kemandirian"],
                          ] as const).map(([key, label]) => {
                            const rawScore = evaluation?.[key];
                            const score = typeof rawScore === "number" && Number.isFinite(rawScore) && rawScore >= 1 && rawScore <= 5
                              ? Math.round(rawScore) : null;
                            return (
                              <div className="parent-hub-rating-row" key={key}>
                                <span>{label}</span>
                                {score === null ? <span className="parent-hub-muted">Belum dinilai</span> : (
                                  <span className="parent-hub-stars" aria-label={score + " dari 5 bintang"}>
                                    {"★".repeat(score)}{"☆".repeat(5 - score)} <small>({score}/5)</small>
                                  </span>
                                )}
                              </div>
                            );
                          })}
                          <div className="parent-hub-topic-note">
                            <strong>Catatan Tutor</strong>
                            <p>{topic.tutorNote || "Belum ada catatan tertulis dari Tutor."}</p>
                          </div>
                        </section>
                      )}

                      {topic.attemptHistory.length > 0 && (
                        <div className="parent-hub-topic-history">
                          <h4>Riwayat Kuis</h4>
                          <ul>
                            {topic.attemptHistory.map((attempt) => (
                              <li key={attempt.attemptNumber}>Percobaan {attempt.attemptNumber}: {attempt.score}/100</li>
                            ))}
                          </ul>
                          {topic.attemptCount === 1 && <small>Nilai di atas adalah nilai terbaik sementara.</small>}
                        </div>
                      )}

                      <div className="parent-hub-topic-history">
                        <h4>Riwayat Proyek</h4>
                        {topicProjects.length === 0 ? (
                          <p>Belum ada riwayat proyek yang tercatat.</p>
                        ) : (
                          <div className="parent-hub-project-list">
                            {topicProjects.map((project) => (
                              <article className="parent-hub-project" key={project.id}>
                                <div className="parent-hub-project-heading">
                                  <strong>Versi {project.version}</strong>
                                  <time>{formatJakartaDate(project.submitted_at)}</time>
                                </div>
                                {project.submission_note && <p>{project.submission_note}</p>}
                                {safeHttpUrl(project.submission_url) && (
                                  <a href={safeHttpUrl(project.submission_url)!} target="_blank" rel="noreferrer">Buka hasil proyek</a>
                                )}
                                {project.review ? (
                                  <div className="parent-hub-project-review">
                                    <strong>{project.review.decision === "approved" ? "Disetujui Tutor" : "Perlu revisi"}</strong>
                                    <p>{project.review.feedback}</p>
                                    <small>Ditinjau {formatJakartaDate(project.review.reviewed_at)}</small>
                                  </div>
                                ) : <p className="parent-hub-muted">Menunggu penilaian Tutor.</p>}
                              </article>
                            ))}
                          </div>
                        )}
                      </div>
                      <Link className="parent-hub-reopen-link" href={"/student/lessons/" + topic.id}>Buka kembali materi</Link>
                    </div>
                  </details>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
