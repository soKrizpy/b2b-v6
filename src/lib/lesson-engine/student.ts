import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { sanitizeStudentLessonContent } from "@/lib/lesson-engine/sanitize";
import { isCompleteTutorReport } from "@/lib/lesson-engine/report-validation";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";
import { BEGIN_TO_SCRATCH_MODULE_ID, QUIZ_MAX_ATTEMPTS } from "@/lib/constants/curriculum";
import { logPerf } from "@/lib/perf-log";
import { resolveSequentialTopicAccess } from "@/lib/lesson-engine/sequential-topic-access";

export { BEGIN_TO_SCRATCH_MODULE_ID };
export const LESSON_STAGE_KEYS = [
  "brief",
  "materials",
  "practice",
  "check",
  "challenge",
  "submission",
] as const;
export type LessonStageKey = (typeof LESSON_STAGE_KEYS)[number];

export type ReleasedTopic = {
  id: number;
  title: string;
  description: string | null;
  order_index: number;
  engine_topic_id: string;
};

export type TopicStageRow = {
  stage_key: LessonStageKey;
  status: "in_progress" | "completed" | "skipped";
};

function perfLog(phase: string, startedAt: number, details: Record<string, number | string | boolean> = {}) {
  logPerf({ event: "b2b_perf", route: "/student/lessons", phase, duration_ms: Math.round(performance.now() - startedAt), ...details });
}

function fail(message: string): never {
  throw new Error(message);
}

export async function getReleasedBeginToScratchTopicIds(
  studentId: string,
  knownCurriculum?: { topicIds: number[]; moduleActive: boolean },
  moduleId = BEGIN_TO_SCRATCH_MODULE_ID,
): Promise<number[]> {
  const functionStartedAt = performance.now();
  const admin = createSupabaseAdminClient();
  const operational = isOperationalLessonEngineEnabled();
  const curriculumStartedAt = performance.now();
  let topicIds: number[];
  let moduleActive: boolean;
  let hasAssignment: boolean;
  let checkAssignmentInParallel: (() => Promise<boolean>) | null = null;
  if (knownCurriculum) {
    topicIds = knownCurriculum.topicIds;
    moduleActive = knownCurriculum.moduleActive;
    hasAssignment = false;
    checkAssignmentInParallel = async () => {
      const { data, error } = await admin.from("student_modules").select("id")
        .eq("student_id", studentId).eq("module_id", moduleId)
        .eq("status", "active").limit(1).maybeSingle();
      if (error) fail("Unable to verify topic access.");
      return Boolean(data);
    };
  } else {
    const [{ data: topics, error: topicError }, { data: assignment, error: assignmentError },
      { data: module, error: moduleError }] = await Promise.all([
      admin.from("topics").select("id")
        .eq("module_id", moduleId).eq("status", "published")
        .not("published_at", "is", null).order("order_index", { ascending: true }),
      admin.from("student_modules").select("id")
        .eq("student_id", studentId).eq("module_id", moduleId)
        .eq("status", "active").limit(1).maybeSingle(),
      admin.from("modules").select("id,is_active")
        .eq("id", moduleId).maybeSingle(),
    ]);
    if (topicError || assignmentError || moduleError) fail("Unable to verify topic access.");
    topicIds = (topics ?? []).map((row) => Number(row.id)).filter(Number.isSafeInteger);
    moduleActive = module?.is_active === true;
    hasAssignment = Boolean(assignment);
  }
  if (!moduleActive || (!knownCurriculum && !hasAssignment)) return [];
  perfLog("release_curriculum_assignment_module", curriculumStartedAt, {
    topic_count: topicIds.length, has_assignment: hasAssignment, module_active: moduleActive,
    reused_curriculum: Boolean(knownCurriculum),
  });
  if (!topicIds.length) return [];
  const historyStartedAt = performance.now();
  const historyPromise = admin.from(operational ? "lesson_engine_topic_release_events" : "stage3_test_topic_release_events")
    .select("topic_id,release_source,source_ref").eq("student_id", studentId).in("topic_id", topicIds)
    .in("release_source", ["meeting", "admin_release"]);
  const progressPromise = Promise.all([
    admin.from(operational ? "lesson_engine_student_topic_stage_progress" : "stage3_test_student_topic_stage_progress")
      .select("topic_id,stage_key,status").eq("student_id", studentId).in("topic_id", topicIds),
    admin.from(operational ? "lesson_engine_topic_submissions" : "stage3_test_student_topic_submissions")
      .select("topic_id,status").eq("student_id", studentId).in("topic_id", topicIds),
    admin.from(operational ? "session_reports" : "stage3_test_session_reports")
      .select("topic_id,status,evaluation,tutor_note,submitted_at").eq("student_id", studentId).in("topic_id", topicIds),
    admin.from(operational ? "lesson_engine_topic_quiz_attempts" : "stage3_test_topic_quiz_attempts")
      .select("topic_id,score,attempt_num").eq("student_id", studentId).in("topic_id", topicIds),
  ]);
  let historicalRows: Array<{ topic_id: number; release_source: string; source_ref: string | null }>;
  let progressRows: Awaited<typeof progressPromise>;
  if (checkAssignmentInParallel) {
    const [{ data: historical, error: historyError }, checkedAssignment, progress] =
      await Promise.all([historyPromise, checkAssignmentInParallel(), progressPromise]);
    if (historyError || progress.some(result => Boolean(result.error))) fail("Unable to load topic access progress.");
    historicalRows = historical ?? [];
    hasAssignment = checkedAssignment;
    progressRows = progress;
  } else {
    const [{ data: historical, error: historyError }, progress] = await Promise.all([historyPromise, progressPromise]);
    if (historyError || progress.some(result => Boolean(result.error))) fail("Unable to load topic access progress.");
    historicalRows = historical ?? [];
    progressRows = progress;
  }
  if (!hasAssignment || !moduleActive) return [];
  const [stageResult, submissionResult, reportResult, attemptResult] = progressRows;
  const stagesByTopic = new Map<number, Array<{stage_key:string;status:string}>>();
  for (const row of stageResult.data ?? []) {
    const id = Number(row.topic_id);
    const rows = stagesByTopic.get(id) ?? [];
    rows.push(row);
    stagesByTopic.set(id, rows);
  }
  const submitted = new Set((submissionResult.data ?? []).filter(row => ["submitted", "resubmitted"].includes(String(row.status))).map(row => Number(row.topic_id)));
  const reported = new Set((reportResult.data ?? []).filter(isCompleteTutorReport).map(row => Number(row.topic_id)));
  const attempts = new Map<number, number>();
  for (const row of attemptResult.data ?? []) {
    const id = Number(row.topic_id);
    attempts.set(id, (attempts.get(id) ?? 0) + 1);
  }
  const completed = new Set<number>();
  const inProgress = new Set<number>();
  for (const topicId of topicIds) {
    const rows = stagesByTopic.get(topicId) ?? [];
    const required = ["brief", "materials", "practice", "check", "submission"];
    const stagesComplete = required.every(key => rows.some(row => row.stage_key === key && ["completed", "skipped"].includes(row.status)));
    if (stagesComplete && submitted.has(topicId) && reported.has(topicId) && (attempts.get(topicId) ?? 0) >= QUIZ_MAX_ATTEMPTS) completed.add(topicId);
    else if (rows.length || submitted.has(topicId)) inProgress.add(topicId);
  }
  const releasedEvents = new Set<number>(historicalRows.map(row => Number(row.topic_id)));
  const access = resolveSequentialTopicAccess({
    topics: topicIds.map((id, index) => ({ id, orderIndex: index + 1 })),
    completedTopicIds: completed,
    manuallyReleasedTopicIds: releasedEvents,
    inProgressTopicIds: inProgress,
    moduleActive,
  });
  const released = new Set<number>(access.filter(item => item.released).map(item => item.topicId));
  perfLog("release_history_explicit_events", historyStartedAt, {
    released_count: released.size, release_event_count: historicalRows.length,
    meeting_and_admin_events_only: true,
  });
  perfLog("release_total", functionStartedAt, { released_count: released.size });
  return [...released];
}
export async function getBeginToScratchTopicList(studentId: string, moduleId = BEGIN_TO_SCRATCH_MODULE_ID) {
  const functionStartedAt = performance.now();
  const admin = createSupabaseAdminClient();
  const operational = isOperationalLessonEngineEnabled();
  const curriculumStartedAt = performance.now();
  const [{ data: module, error: moduleError }, { data: topics, error: topicsError }] =
    await Promise.all([
      admin.from("modules").select("id,title,level,is_active")
        .eq("id", moduleId).maybeSingle(),
      admin.from("topics")
        .select("id,title,description,order_index,engine_topic_id")
        .eq("module_id", moduleId)
        .eq("status", "published")
        .not("published_at", "is", null)
        .order("order_index", { ascending: true }),
    ]);
  if (moduleError || topicsError) fail("Unable to load lesson curriculum.");

  perfLog("curriculum_module_and_topics", curriculumStartedAt, { topic_count: (topics ?? []).length });
  const topicRows = (topics ?? []) as ReleasedTopic[];
  const progressStartedAt = performance.now();
  const publishedTopicIds = topicRows.map((topic) => Number(topic.id));
  const topicScope = publishedTopicIds.length ? publishedTopicIds : [-1];
  const [releasedIds, { data: stages, error: stagesError }, { data: submissions, error: submissionsError },
    { data: reports, error: reportsError }, { data: attempts, error: attemptsError }] = await Promise.all([
    getReleasedBeginToScratchTopicIds(studentId, {
      topicIds: publishedTopicIds,
      moduleActive: module?.is_active === true,
    }, moduleId),
    admin.from(operational ? "lesson_engine_student_topic_stage_progress" : "stage3_test_student_topic_stage_progress")
      .select("topic_id,stage_key,status").eq("student_id", studentId).in("topic_id", topicScope),
    admin.from(operational ? "lesson_engine_topic_submissions" : "stage3_test_student_topic_submissions")
      .select("topic_id,status").eq("student_id", studentId).in("topic_id", topicScope),
    admin.from(operational ? "session_reports" : "stage3_test_session_reports")
      .select("topic_id,status,evaluation,tutor_note,submitted_at").eq("student_id", studentId).in("topic_id", topicScope),
    admin.from(operational ? "lesson_engine_topic_quiz_attempts" : "stage3_test_topic_quiz_attempts")
      .select("topic_id,score,attempt_num,submitted_at").eq("student_id", studentId).in("topic_id", topicScope),
  ]);
  perfLog("release_and_student_progress_queries", progressStartedAt, { stage_rows: (stages ?? []).length, submission_rows: (submissions ?? []).length, report_rows: (reports ?? []).length, quiz_attempt_rows: (attempts ?? []).length });
  if (stagesError || submissionsError || reportsError || attemptsError) {
    fail("Unable to load Lesson Engine progress.");
  }

  const mappingStartedAt = performance.now();
  const released = new Set(releasedIds);
  const visibleTopics = topicRows.filter((topic) => released.has(Number(topic.id)));
  const stageRows = (stages ?? []) as Array<{topic_id:number;stage_key:LessonStageKey;status:string}>;
  const stagesByTopic = new Map<number, typeof stageRows>();
  for (const row of stageRows) {
    const id = Number(row.topic_id);
    const rows = stagesByTopic.get(id) ?? [];
    rows.push(row);
    stagesByTopic.set(id, rows);
  }
  const submittedTopics = new Set((submissions ?? [])
    .filter((row) => ["submitted", "resubmitted"].includes(String(row.status)))
    .map((row) => Number(row.topic_id)));
  const latestReportByTopic = new Map<number, (typeof reports extends (infer R)[] | null ? R : never)>();
  for (const report of reports ?? []) {
    if (!isCompleteTutorReport(report)) continue;
    const id = Number(report.topic_id);
    const previous = latestReportByTopic.get(id);
    if (!previous || new Date(String(report.submitted_at ?? 0)).getTime() >
        new Date(String(previous.submitted_at ?? 0)).getTime()) {
      latestReportByTopic.set(id, report);
    }
  }
  const attemptsByTopic = new Map<number, NonNullable<typeof attempts>>();
  for (const attempt of attempts ?? []) {
    const id = Number(attempt.topic_id);
    const rows = attemptsByTopic.get(id) ?? [];
    rows.push(attempt);
    attemptsByTopic.set(id, rows);
  }
  const result = {
    module: module ?? { id: moduleId, title: "Scratch Beginner", level: null, is_active: false },
    totalPublishedTopics: topicRows.length,
    topics: visibleTopics.map((topic) => {
      const topicId = Number(topic.id);
      const topicStages = stagesByTopic.get(topicId) ?? [];
      const requiredStages = ["brief", "materials", "practice", "check", "submission"];
      const requiredComplete = requiredStages.every((key) =>
        topicStages.some((row) => row.stage_key === key && (row.status === "completed" || row.status === "skipped"))
      );
      const hasSubmission = submittedTopics.has(topicId);
      const latestReport = latestReportByTopic.get(topicId);
      const hasSubmittedReport = Boolean(latestReport);
      const topicAttempts = attemptsByTopic.get(topicId) ?? [];
      const bestScore = topicAttempts.length
        ? Math.max(...topicAttempts.map((row) => Number(row.score)))
        : null;
      let status = "Belum dimulai";
      if (hasSubmission && !hasSubmittedReport) status = "Menunggu laporan tutor";
      else if (hasSubmittedReport && topicAttempts.length >= QUIZ_MAX_ATTEMPTS) status = "Evaluasi selesai";
      else if (hasSubmittedReport && topicAttempts.length === 1) status = "Quiz kesempatan kedua";
      else if (hasSubmission && hasSubmittedReport) status = "Quiz tersedia";
      else if (requiredComplete || topicStages.length) status = "Sedang dipelajari";
      return {
        ...topic,
        status,
        isCompleted: requiredComplete && hasSubmittedReport && topicAttempts.length >= QUIZ_MAX_ATTEMPTS,
        stageCount: topicStages.filter((row) => row.status === "completed" || row.status === "skipped").length,
        bestScore,
        attemptCount: topicAttempts.length,
        attemptHistory: topicAttempts
          .slice()
          .sort((a, b) => Number(a.attempt_num) - Number(b.attempt_num))
          .map((attempt) => ({
            attemptNumber: Number(attempt.attempt_num),
            score: Number(attempt.score),
            submittedAt: String(attempt.submitted_at),
          })),
        hasSubmission,
        reportStatus: hasSubmittedReport ? "submitted" : "pending",
        tutorEvaluation: latestReport?.evaluation && typeof latestReport.evaluation === "object"
          ? latestReport.evaluation
          : null,
        tutorNote: typeof latestReport?.tutor_note === "string" ? latestReport.tutor_note : null,
        tutorReportSubmittedAt: typeof latestReport?.submitted_at === "string" ? latestReport.submitted_at : null,
      };
    }),
  };
  perfLog("map_student_topic_list", mappingStartedAt, { visible_topic_count: result.topics.length });
  perfLog("topic_list_total", functionStartedAt, { visible_topic_count: result.topics.length });
  return result;
}

export async function getReleasedTopicIdsForTopic(studentId: string, topicId: number): Promise<number[]> {
  if (!Number.isSafeInteger(topicId) || topicId <= 0) return [];
  const admin = createSupabaseAdminClient();
  const { data: topic, error } = await admin.from("topics").select("module_id,status,published_at")
    .eq("id", topicId).maybeSingle();
  if (error || !topic || topic.status !== "published" || !topic.published_at) return [];
  return getReleasedBeginToScratchTopicIds(studentId, undefined, Number(topic.module_id));
}

export async function getReleasedTopicWorkspace(studentId: string, topicId: number) {
  if (!Number.isSafeInteger(topicId) || topicId <= 0) return null;
  const releasedIds = await getReleasedTopicIdsForTopic(studentId, topicId);
  if (!releasedIds.includes(topicId)) return null;

  const admin = createSupabaseAdminClient();
  const operational = isOperationalLessonEngineEnabled();
  const workspaceStartedAt = performance.now();
  const [
    { data: topic, error: topicError },
    { data: stages, error: stagesError },
    { data: submission, error: submissionError },
    { data: projectSubmissions, error: projectSubmissionsError },
    { data: projectReviews, error: projectReviewsError },
    { data: reports, error: reportsError },
    { data: reflection, error: reflectionError },
  ] = await Promise.all([
    admin.from("topics")
      .select("id,module_id,title,description,order_index,engine_topic_id,lesson_content")
      .eq("id", topicId)
      .eq("status", "published").not("published_at", "is", null).maybeSingle(),
    admin.from(operational ? "lesson_engine_student_topic_stage_progress" : "stage3_test_student_topic_stage_progress")
      .select("stage_key,status,completed_at,check_answers").eq("student_id", studentId).eq("topic_id", topicId),
    admin.from(operational ? "lesson_engine_topic_submissions" : "stage3_test_student_topic_submissions")
      .select("submission_url,submission_note,status,submitted_at")
      .eq("student_id", studentId).eq("topic_id", topicId).maybeSingle(),
    admin.from(operational ? "lesson_engine_project_submissions" : "stage4_test_project_submissions")
      .select("id,version,submission_url,submission_note,submitted_at")
      .eq("student_id", studentId).eq("topic_id", topicId)
      .order("version", { ascending: false }).limit(20),
    admin.from(operational ? "lesson_engine_project_reviews" : "stage4_test_project_reviews")
      .select("submission_version_id,decision,feedback,reviewed_at")
      .eq("student_id", studentId).eq("topic_id", topicId)
      .order("reviewed_at", { ascending: false }).limit(20),
    admin.from(operational ? "session_reports" : "stage3_test_session_reports")
      .select("status,evaluation,tutor_note,submitted_at")
      .eq("student_id", studentId).eq("topic_id", topicId)
      .eq("status", "submitted").not("submitted_at", "is", null).limit(5),
    operational
      ? admin.from("lesson_engine_student_topic_reflections")
          .select("learned_today,favorite_part,difficult_part,updated_at")
          .eq("student_id", studentId).eq("topic_id", topicId).maybeSingle()
      : Promise.resolve({ data: null, error: null }),
  ]);
  if (topicError || stagesError || submissionError || projectSubmissionsError || projectReviewsError || reportsError) {
    fail("Unable to load Lesson Workspace.");
  }
  logPerf({
    event: "b2b_perf", route: "/student/lessons/[topicId]", phase: "workspace_queries_total",
    duration_ms: Math.round(performance.now() - workspaceStartedAt),
    project_versions: projectSubmissions?.length ?? 0, project_reviews: projectReviews?.length ?? 0,
  });
  if (!topic) return null;

  const { data: module, error: moduleError } = await admin.from("modules")
    .select("title").eq("id", topic.module_id).maybeSingle();
  if (moduleError) fail("Unable to load lesson module.");

  const content = (topic.lesson_content ?? {}) as Record<string, unknown>;
  const safeContent = sanitizeStudentLessonContent(content);
  const projectHistory = (projectSubmissions ?? []).map((row) => ({
    ...row,
    review: (projectReviews ?? []).find((review) => review.submission_version_id === row.id) ?? null,
  })).sort((a, b) => Number(a.version) - Number(b.version));
  const hasSubmittedEvidence = Boolean(submission && ["submitted", "resubmitted"].includes(String(submission.status)));
  const hasCompleteReport = (reports ?? []).some((row) => isCompleteTutorReport(row));

  return {
    topic: {
      id: Number(topic.id),
      module_id: Number(topic.module_id),
      module_title: String(module?.title ?? "Modul Pembelajaran"),
      title: String(topic.title),
      description: typeof topic.description === "string" ? topic.description : null,
      order_index: Number(topic.order_index),
      engine_topic_id: String(topic.engine_topic_id),
    },
    content: safeContent,
    stages: stages ?? [],
    submission: submission ?? null,
    projectHistory,
    reflection: reflection ? {
      learnedToday: String(reflection.learned_today ?? ""),
      favoritePart: String(reflection.favorite_part ?? ""),
      difficultPart: String(reflection.difficult_part ?? ""),
      updatedAt: typeof reflection.updated_at === "string" ? reflection.updated_at : null,
    } : null,
    reflectionStorageReady: operational && !reflectionError,
    quizUnlocked: hasSubmittedEvidence && hasCompleteReport,
  };
}
