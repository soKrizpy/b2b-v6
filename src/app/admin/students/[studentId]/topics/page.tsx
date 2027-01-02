import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getAdminStudentEditor } from "@/lib/admin/student-editor";
import AdminStudentTopicReleases from "./topic-releases";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";
import { isCompleteTutorReport } from "@/lib/lesson-engine/report-validation";
import { resolveSequentialTopicAccess } from "@/lib/lesson-engine/sequential-topic-access";
import { QUIZ_MAX_ATTEMPTS } from "@/lib/constants/curriculum";

export const dynamic = "force-dynamic";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function AdminStudentTopicsPage({ params }: { params: Promise<{ studentId: string }> }) {
  try { await requireAdmin(); } catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }
  const { studentId } = await params;
  if (!UUID.test(studentId)) notFound();
  const student = await getAdminStudentEditor(studentId);
  if (!student) notFound();
  const activeModuleIds = student.modules.filter((module) => module.status === "active").map((module) => Number(module.id));
  const admin = createSupabaseAdminClient();
  const operational = isOperationalLessonEngineEnabled();
  const releaseTable = operational ? "lesson_engine_topic_release_events" : "stage3_test_topic_release_events";
  const stageTable = operational ? "lesson_engine_student_topic_stage_progress" : "stage3_test_student_topic_stage_progress";
  const submissionTable = operational ? "lesson_engine_topic_submissions" : "stage3_test_student_topic_submissions";
  const reportTable = operational ? "session_reports" : "stage3_test_session_reports";
  const attemptTable = operational ? "lesson_engine_topic_quiz_attempts" : "stage3_test_topic_quiz_attempts";
  const [{ data: modules, error: moduleError }, { data: topics, error: topicError }] = await Promise.all([
    activeModuleIds.length ? admin.from("modules").select("id,title,is_active").in("id", activeModuleIds).eq("is_active", true) : Promise.resolve({ data: [], error: null }),
    activeModuleIds.length ? admin.from("topics").select("id,module_id,title,order_index").in("module_id", activeModuleIds).eq("status", "published").not("published_at", "is", null).order("order_index", { ascending: true }) : Promise.resolve({ data: [], error: null }),
  ]);
  if (moduleError || topicError) throw new Error("Unable to load student topic access.");

  const topicRows = topics ?? [];
  const topicIds = topicRows.map((topic) => Number(topic.id));
  const scope = topicIds.length ? topicIds : [-1];
  const [{ data: releases, error: releaseError }, { data: stages, error: stageError },
    { data: submissions, error: submissionError }, { data: reports, error: reportError },
    { data: attempts, error: attemptError }] = await Promise.all([
    topicRows.length ? admin.from(releaseTable).select("topic_id").eq("student_id", studentId).in("topic_id", scope).in("release_source", ["meeting", "admin_release"]) : Promise.resolve({ data: [], error: null }),
    topicRows.length ? admin.from(stageTable).select("topic_id,stage_key,status").eq("student_id", studentId).in("topic_id", scope) : Promise.resolve({ data: [], error: null }),
    topicRows.length ? admin.from(submissionTable).select("topic_id,status").eq("student_id", studentId).in("topic_id", scope) : Promise.resolve({ data: [], error: null }),
    topicRows.length ? admin.from(reportTable).select("topic_id,status,evaluation,tutor_note,submitted_at").eq("student_id", studentId).in("topic_id", scope) : Promise.resolve({ data: [], error: null }),
    topicRows.length ? admin.from(attemptTable).select("topic_id,score,attempt_num").eq("student_id", studentId).in("topic_id", scope) : Promise.resolve({ data: [], error: null }),
  ]);
  if (releaseError || stageError || submissionError || reportError || attemptError) throw new Error("Unable to load student topic progress.");

  const released = new Set((releases ?? []).map((row) => Number(row.topic_id)));
  const stagesByTopic = new Map<number, Array<{ stage_key: string; status: string }>>();
  for (const row of stages ?? []) {
    const id = Number(row.topic_id);
    const list = stagesByTopic.get(id) ?? [];
    list.push(row);
    stagesByTopic.set(id, list);
  }
  const submitted = new Set((submissions ?? []).filter((row) => ["submitted", "resubmitted"].includes(String(row.status))).map((row) => Number(row.topic_id)));
  const completedReports = new Set((reports ?? []).filter(isCompleteTutorReport).map((row) => Number(row.topic_id)));
  const attemptsByTopic = new Map<number, number>();
  for (const row of attempts ?? []) {
    const id = Number(row.topic_id);
    attemptsByTopic.set(id, (attemptsByTopic.get(id) ?? 0) + 1);
  }
  const completedTopicIds = new Set<number>();
  const inProgressTopicIds = new Set<number>();
  for (const topic of topicRows) {
    const id = Number(topic.id);
    const rows = stagesByTopic.get(id) ?? [];
    const requiredComplete = ["brief", "materials", "practice", "check", "submission"]
      .every((key) => rows.some((row) => row.stage_key === key && (row.status === "completed" || row.status === "skipped")));
    const hasSubmission = submitted.has(id);
    if (requiredComplete && hasSubmission && completedReports.has(id) && (attemptsByTopic.get(id) ?? 0) >= QUIZ_MAX_ATTEMPTS) completedTopicIds.add(id);
    else if (rows.length > 0 || hasSubmission) inProgressTopicIds.add(id);
  }

  const moduleTitles = new Map((modules ?? []).map((module) => [Number(module.id), String(module.title)]));
  const accessByTopic = new Map<number, ReturnType<typeof resolveSequentialTopicAccess>[number]>();
  for (const module of modules ?? []) {
    const moduleId = Number(module.id);
    const moduleTopics = topicRows.filter((topic) => Number(topic.module_id) === moduleId);
    const access = resolveSequentialTopicAccess({
      topics: moduleTopics.map((topic) => ({ id: Number(topic.id), orderIndex: Number(topic.order_index) })),
      completedTopicIds,
      manuallyReleasedTopicIds: released,
      inProgressTopicIds,
      moduleActive: activeModuleIds.includes(moduleId),
    });
    for (const item of access) accessByTopic.set(item.topicId, item);
  }
  const items = topicRows.map((topic) => {
    const id = Number(topic.id);
    return {
      id,
      moduleTitle: moduleTitles.get(Number(topic.module_id)) ?? "Modul",
      title: String(topic.title),
      orderIndex: Number(topic.order_index),
      status: accessByTopic.get(id)?.status ?? "Terkunci" as const,
    };
  });
  return <main className="page mpin-page">
    <Link className="mpin-back-link" href={"/admin/students/" + encodeURIComponent(studentId) + "/edit"}>← Kembali ke data siswa</Link>
    <section className="mpin-card">
      <p className="mpin-eyebrow">BITS2BYTES · ADMIN · AKSES MATERI</p>
      <h1>Buka Topik Siswa</h1>
      <p className="mpin-description">Siswa: <strong>{student.fullName}</strong>. Status akses mengikuti aturan pembukaan topik yang sama dengan halaman siswa. Admin dapat membuka topik yang masih terkunci pada modul aktif.</p>
      {items.length ? <AdminStudentTopicReleases studentId={studentId} topics={items} /> : <p className="mpin-warning">Belum ada topik terbit pada modul aktif siswa ini.</p>}
    </section>
  </main>;
}
