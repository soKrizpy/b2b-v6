import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireStudent } from "@/lib/auth/require-admin";
import { getBeginToScratchTopicList } from "@/lib/lesson-engine/student";
import { SCRATCH_BEGINNER_MODULE_ID } from "@/lib/constants/curriculum";
import { getStudentEnrolledModules } from "@/lib/student/enrolled-modules";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { attachParentHubProjectReviews } from "@/lib/student/parent-hub";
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

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Tanggal tidak tersedia" : date.toLocaleDateString("id-ID", {
    day: "numeric", month: "long", year: "numeric",
  });
}

export default async function StudentParentHubPage() {
  let user;
  try {
    ({ user } = await requireStudent());
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/student/login");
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
    topics: moduleLists.flatMap((item) => item.topics),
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
  }).filter((report) =>
    report.status === "submitted" && typeof report.submitted_at === "string" && Boolean(report.submitted_at)
  );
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

  return (
    <main className="page student-parent-hub">
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <div>
          <p className="mpin-eyebrow">BITS2BYTES · LAPORAN BELAJAR</p>
          <h1 style={{ margin: "6px 0" }}>Ringkasan Belajar</h1>
          <p style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>Ringkasan ini hanya untuk dilihat dan bisa dibuka kembali kapan saja.</p>
        </div>
      </header>
      <section style={{ marginTop: 22, padding: 20, border: "1px solid var(--border, #e5e7eb)", borderRadius: 14 }}>
        <h2 style={{ marginTop: 0 }}>{data.module.title}</h2>
        <p>{data.topics.length} topik tersedia untuk dipelajari.</p>
        <p style={{ marginBottom: 0 }}>Laporan ini hanya menampilkan data belajar dari akun siswa ini.</p>
      </section>
      <section aria-label="Ringkasan perkembangan" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(155px,1fr))", gap: 10, marginTop: 14 }}>
        {[
          ["Topik selesai", String(completedTopicCount)],
          ["Menunggu laporan Tutor", String(waitingTutorCount)],
          ["Proyek disetujui", String(approvedVersionCount)],
          ["Proyek perlu revisi", String(revisionVersionCount)],
        ].map(([label, value]) => (
          <div key={label} style={{ padding: 14, border: "1px solid var(--border, #e5e7eb)", borderRadius: 12, background: "var(--card, #fff)" }}>
            <small style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>{label}</small>
            <p className="studio-stat-value" style={{ margin: "5px 0 0", fontSize: 24, fontWeight: 700 }}>{value}</p>
          </div>
        ))}
      </section>
      <section aria-label="Laporan Sesi Tutor" style={{ marginTop: 18 }}>
        <h2>Laporan Sesi Tutor</h2>
        {submittedReports.length === 0 ? (
          <div className="studio-empty-state">
            <StudioEmptyIllustration variant="reports" />
            <p>Belum ada laporan sesi yang dikirim Tutor.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            {submittedReports.map((report) => {
              const evaluation = report.evaluation && typeof report.evaluation === "object"
                ? report.evaluation as Record<string, unknown> : {};
              const reportTopic = typeof report.topic === "string" && report.topic.trim()
                ? report.topic : `Materi #${report.topic_id}`;
              return (
                <article key={String(report.id)} style={{ padding: 18, border: "1px solid var(--border, #e5e7eb)", borderRadius: 14, background: "var(--card, #fff)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                    <div>
                      <p className="mpin-eyebrow" style={{ margin: 0 }}>SESI TUTOR · TERKIRIM</p>
                      <h3 style={{ margin: "5px 0" }}>{reportTopic}</h3>
                    </div>
                    <small style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>Dikirim {formatDate(String(report.submitted_at))}</small>
                  </div>
                  {typeof report.taught_content === "string" && report.taught_content.trim() && (
                    <p style={{ margin: "8px 0" }}>{report.taught_content}</p>
                  )}
                  <div style={{ display: "grid", gap: 6, marginTop: 12 }}>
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
                        <div key={key} style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                          <span>{label}</span>
                          {score === null ? <span style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>Belum dinilai</span> : (
                            <span aria-label={`${score} dari 5 bintang`} style={{ color: "var(--v6-color-star-filled, #8A650B)", whiteSpace: "nowrap" }}>
                              <span role="img" aria-label={`${score} dari 5 bintang`}>{"★".repeat(score)}{"☆".repeat(5 - score)}</span> <small>({score}/5)</small>
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid var(--border, #d1d5db)" }}>
                    <strong>Catatan Tutor</strong>
                    <p style={{ margin: "6px 0 0", whiteSpace: "pre-wrap" }}>
                      {typeof report.tutor_note === "string" && report.tutor_note.trim()
                        ? report.tutor_note : "Tidak ada catatan tertulis."}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
      {data.topics.length === 0 ? (
        <section className="studio-empty-state" style={{ marginTop: 16 }}>
          <StudioEmptyIllustration variant="modules" />
          <p>Belum ada topik yang tersedia untuk siswa ini.</p>
        </section>
      ) : (
        <section style={{ display: "grid", gap: 12, marginTop: 16 }}>
          {data.topics.map((topic) => {
            const topicProjects = projectsByTopic.get(Number(topic.id)) ?? [];
            const evaluation = topic.tutorEvaluation as Record<string, unknown> | null;
            return (
              <article key={topic.id} style={{ padding: 18, border: "1px solid var(--border, #e5e7eb)", borderRadius: 14, background: "var(--card, #fff)" }}>
                <p className="mpin-eyebrow">TOPIK {topic.order_index}</p>
                <h2 style={{ margin: "5px 0 12px" }}>{topic.title}</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12 }}>
                  <div>
                    <small style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>PROGRES</small>
                    <p style={{ margin: "4px 0" }}>{topic.stageCount}/6 tahap · {topic.status}</p>
                  </div>
                  <div>
                    <small style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>PROYEK</small>
                    <p style={{ margin: "4px 0" }}>{topic.hasSubmission ? "Sudah dikumpulkan" : "Belum dikumpulkan"}</p>
                  </div>
                  <div>
                    <small style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>LAPORAN TUTOR</small>
                    <p style={{ margin: "4px 0" }}>{topic.reportStatus === "submitted" ? "Sudah dikirim" : topic.hasSubmission ? "Menunggu laporan Tutor" : "Belum ada laporan"}</p>
                  </div>
                  <div>
                    <small style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>NILAI TERBAIK QUIZ</small>
                    <p className="studio-stat-value" style={{ margin: "4px 0", fontSize: 20, fontWeight: 700 }}>{topic.bestScore === null ? "Belum dinilai" : `${topic.bestScore}/100`}</p>
                    <small style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>{topic.attemptCount}/2 kesempatan digunakan</small>
                  </div>
                </div>

                {(topic.reportStatus === "submitted" && (topic.tutorNote || evaluation)) && (
                  <section style={{ marginTop: 14, padding: 14, borderRadius: 12, background: "var(--v6-color-surface-muted, var(--muted, #f3f4f6))" }}>
                    <h3 style={{ margin: "0 0 10px" }}>Penilaian Tutor</h3>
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
                        <div key={key} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "4px 0" }}>
                          <span>{label}</span>
                          {score === null ? <span style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>Belum dinilai</span> : (
                            <span aria-label={`${score} dari 5 bintang`} style={{ color: "var(--v6-color-star-filled, #8A650B)", whiteSpace: "nowrap" }}>
                              <span role="img" aria-label={`${score} dari 5 bintang`}>{"★".repeat(score)}{"☆".repeat(5 - score)}</span> <small>({score}/5)</small>
                            </span>
                          )}
                        </div>
                      );
                    })}
                    <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid var(--border, #d1d5db)" }}>
                      <strong>Catatan Tutor</strong>
                      <p style={{ margin: "6px 0 0", whiteSpace: "pre-wrap" }}>{topic.tutorNote || "Belum ada catatan tertulis dari Tutor."}</p>
                    </div>
                  </section>
                )}

                {topic.attemptHistory.length > 0 && (
                  <div style={{ marginTop: 12 }}>
                    <strong style={{ fontSize: 13 }}>Riwayat Kuis</strong>
                    <ul style={{ margin: "6px 0" }}>
                      {topic.attemptHistory.map((attempt) => (
                        <li key={attempt.attemptNumber}>Percobaan {attempt.attemptNumber}: {attempt.score}/100</li>
                      ))}
                    </ul>
                    {topic.attemptCount === 1 && <small style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>Nilai di atas adalah nilai terbaik sementara.</small>}
                  </div>
                )}

                <section style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--border, #e5e7eb)" }}>
                  <h3 style={{ margin: "0 0 8px" }}>Riwayat Proyek</h3>
                  {topicProjects.length === 0 ? <p style={{ margin: 0, color: "var(--v6-color-text-muted, #5E6B64)" }}>Belum ada riwayat proyek yang tercatat.</p> : (
                    <div style={{ display: "grid", gap: 10 }}>
                      {topicProjects.map((project) => (
                        <div key={project.id} style={{ padding: 12, border: "1px solid var(--border, #e5e7eb)", borderRadius: 10 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                            <strong>Versi {project.version}</strong>
                            <small style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>Dikirim {formatDate(project.submitted_at)}</small>
                          </div>
                          {project.submission_note && <p style={{ margin: "8px 0" }}>{project.submission_note}</p>}
                          {safeHttpUrl(project.submission_url) && (
                            <p style={{ margin: "6px 0" }}>
                              <a href={safeHttpUrl(project.submission_url)!} target="_blank" rel="noreferrer">Buka hasil proyek</a>
                            </p>
                          )}
                          {project.review ? (
                            <div style={{ marginTop: 8 }}>
                              <strong>{project.review.decision === "approved" ? "Disetujui Tutor" : "Perlu revisi"}</strong>
                              <p style={{ margin: "4px 0" }}>{project.review.feedback}</p>
                              <small style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>Ditinjau {formatDate(project.review.reviewed_at)}</small>
                            </div>
                          ) : <p style={{ margin: "8px 0 0", color: "var(--v6-color-text-muted, #5E6B64)" }}>Menunggu penilaian Tutor.</p>}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
                <Link href={`/student/lessons/${topic.id}`} style={{ display: "inline-flex", alignItems: "center", minHeight: 48, marginTop: 8 }}>Buka kembali materi</Link>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}
