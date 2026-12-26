import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { keepMeetingsWithPublishedTopics } from "@/lib/lesson-engine/tutor-targets";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";
import { canTutorReadTopicReflection } from "@/lib/lesson-engine/reflection";

function fail(message: string): never {
  throw new Error(message);
}

type TutorProjectSubmission = {
  id: string;
  student_id: string;
  topic_id: number;
  version: number;
  submission_url: string | null;
  submission_note: string | null;
  submitted_at: string;
};

type TutorReportTarget = {
  meetingId: number | null;
  meetingTitle: string;
  meetingDate: string;
  studentId: string;
  studentName: string;
  topicId: number;
  topicTitle: string;
  topicOrder: number;
  reportStatus: string;
  reportVersion: number;
  competencies: string[];
  averageRating: number | null;
  hasSubmission: boolean;
  projectReviewStatus: string;
};

function parseCompetencies(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.filter((item): item is string => typeof item === "string").map((item) => item.trim()).filter(Boolean);
  }
  if (raw && typeof raw === "object" && Array.isArray((raw as { items?: unknown }).items)) {
    return ((raw as { items: unknown[] }).items)
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function computeAverageRating(raw: unknown): number | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const scores = Object.values(raw as Record<string, unknown>)
    .map((value) => Number(value))
    .filter((value) => Number.isFinite(value) && value >= 1 && value <= 5);
  if (scores.length === 0) return null;
  return Math.round((scores.reduce((sum, score) => sum + score, 0) / scores.length) * 10) / 10;
}

export async function getTutorReportTargets(tutorId: string) {
  const admin = createSupabaseAdminClient();
  const operational = isOperationalLessonEngineEnabled();
  const [
    { data: assignments, error: assignmentError },
    { data: meetings, error: meetingError },
  ] = await Promise.all([
    admin.from("tutor_student_assignments").select("student_id")
      .eq("tutor_id", tutorId).eq("status", "active").is("ended_at", null),
    admin.from("meetings")
      .select("id,title,meeting_date,topic_id,module_id,completion_status")
      .eq("teacher_id", tutorId)
      .not("topic_id", "is", null)
      .lte("meeting_date", new Date().toISOString())
      .is("deleted_at", null)
      .order("meeting_date", { ascending: false })
      .limit(50),
  ]);
  if (assignmentError || meetingError) fail("Unable to load tutor assignments and meetings.");

  const assignedStudentIds = [...new Set((assignments ?? []).map((row) => String(row.student_id)))];
  const meetingRows = (meetings ?? []).filter((meeting) =>
    !["cancelled", "soft_deleted"].includes(String(meeting.completion_status ?? "scheduled"))
  );
  const meetingIds = meetingRows.map((meeting) => Number(meeting.id));
  const { data: attendees, error: attendeeError } = meetingIds.length
    ? await admin.from("meeting_students").select("meeting_id,student_id").in("meeting_id", meetingIds)
    : { data: [], error: null };
  if (attendeeError) fail("Unable to load meeting students.");

  const attendeeRows = attendees ?? [];
  const studentIds = [...new Set([...assignedStudentIds, ...attendeeRows.map((row) => String(row.student_id))])];
  const meetingTopicIds = meetingRows.map((row) => Number(row.topic_id));
  const [
    { data: students, error: studentError },
    { data: reports, error: reportError },
    { data: projectSubmissions, error: projectSubmissionsError },
  ] = await Promise.all([
    studentIds.length ? admin.from("students").select("id,full_name").in("id", studentIds) : Promise.resolve({ data: [], error: null }),
    meetingIds.length ? admin.from(operational ? "session_reports" : "stage3_test_session_reports")
      .select("meeting_id,student_id,status,version,submitted_at,competencies,evaluation").in("meeting_id", meetingIds)
      : Promise.resolve({ data: [], error: null }),
    assignedStudentIds.length ? admin.from(operational ? "lesson_engine_project_submissions" : "stage4_test_project_submissions")
      .select("id,student_id,topic_id,version,submission_url,submission_note,submitted_at")
      .in("student_id", studentIds).order("submitted_at", { ascending: false }).limit(500)
      : Promise.resolve({ data: [], error: null }),
  ]);
  if (studentError || reportError || projectSubmissionsError) fail("Unable to load tutor report data.");

  const projectTopicIds = (projectSubmissions ?? []).map((row) => Number(row.topic_id));
  const topicIds = [...new Set([...meetingTopicIds, ...projectTopicIds])];
  const [
    { data: topics, error: topicError },
    { data: meetingSubmissions, error: submissionError },
    { data: projectReviews, error: projectReviewsError },
  ] = await Promise.all([
    topicIds.length ? admin.from("topics").select("id,title,order_index,module_id")
      .in("id", topicIds).eq("status", "published")
      : Promise.resolve({ data: [], error: null }),
    attendeeRows.length && meetingTopicIds.length
      ? admin.from(operational ? "lesson_engine_topic_submissions" : "stage3_test_student_topic_submissions").select("student_id,topic_id,status")
        .in("student_id", [...new Set(attendeeRows.map((row) => String(row.student_id)))])
        .in("topic_id", meetingTopicIds)
      : Promise.resolve({ data: [], error: null }),
    assignedStudentIds.length && topicIds.length
      ? admin.from(operational ? "lesson_engine_project_reviews" : "stage4_test_project_reviews")
        .select("submission_version_id,student_id,topic_id,decision,feedback,reviewed_at")
        .in("student_id", studentIds).in("topic_id", topicIds)
        .order("reviewed_at", { ascending: false }).limit(500)
      : Promise.resolve({ data: [], error: null }),
  ]);
  if (topicError || submissionError || projectReviewsError) fail("Unable to load tutor project status.");

  const topicById = new Map((topics ?? []).map((topic) => [Number(topic.id), topic]));
  const meetingModuleIds = [...new Set(meetingTopicIds.map((id) => Number(topicById.get(id)?.module_id)).filter(Number.isSafeInteger))];
  const attendeeStudentIds = [...new Set(attendeeRows.map((row) => String(row.student_id)))];
  const [{ data: activeModules, error: activeModulesError }, { data: activeEnrollments, error: activeEnrollmentsError }] = await Promise.all([
    meetingModuleIds.length ? admin.from("modules").select("id").in("id", meetingModuleIds).eq("is_active", true) : Promise.resolve({ data: [], error: null }),
    meetingModuleIds.length && attendeeStudentIds.length ? admin.from("student_modules").select("student_id,module_id").in("student_id", attendeeStudentIds).in("module_id", meetingModuleIds).eq("status", "active") : Promise.resolve({ data: [], error: null }),
  ]);
  if (activeModulesError || activeEnrollmentsError) fail("Unable to verify Tutor module assignments.");
  const activeModuleIds = new Set((activeModules ?? []).map((row) => Number(row.id)));
  const activeEnrollmentKeys = new Set((activeEnrollments ?? []).map((row) => `${row.student_id}:${row.module_id}`));
  const publishedMeetingRows = keepMeetingsWithPublishedTopics(meetingRows, topics ?? []).filter((meeting) => {
    const topic = topicById.get(Number(meeting.topic_id));
    const moduleId = Number(topic?.module_id);
    return Boolean(topic && activeModuleIds.has(moduleId) && (!meeting.module_id || Number(meeting.module_id) === moduleId));
  });
  const latestProjectByStudentTopic = new Map<string, TutorProjectSubmission>();
  for (const row of projectSubmissions ?? []) {
    const key = `${row.student_id}:${row.topic_id}`;
    const current = latestProjectByStudentTopic.get(key);
    if (!current || Number(row.version) > Number(current.version)) latestProjectByStudentTopic.set(key, row);
  }
  const reviewBySubmissionId = new Map((projectReviews ?? []).map((row) => [row.submission_version_id, row]));
  const targets: TutorReportTarget[] = publishedMeetingRows.flatMap((meeting) => attendeeRows
    .filter((attendee) => {
      const topic = topicById.get(Number(meeting.topic_id));
      return Number(attendee.meeting_id) === Number(meeting.id) && Boolean(topic && activeEnrollmentKeys.has(`${attendee.student_id}:${topic.module_id}`));
    })
    .map((attendee) => {
      const student = (students ?? []).find((row) => row.id === attendee.student_id);
      const topic = (topics ?? []).find((row) => Number(row.id) === Number(meeting.topic_id));
      const report = (reports ?? []).find((row) =>
        Number(row.meeting_id) === Number(meeting.id) && row.student_id === attendee.student_id
      ) as { status?: string; version?: number; competencies?: unknown; evaluation?: unknown } | undefined;
      const submission = (meetingSubmissions ?? []).find((row) =>
        row.student_id === attendee.student_id && Number(row.topic_id) === Number(meeting.topic_id)
      );
      const latestProject = latestProjectByStudentTopic.get(`${attendee.student_id}:${meeting.topic_id}`);
      const latestReview = latestProject ? reviewBySubmissionId.get(latestProject.id) ?? null : null;
      return {
        meetingId: Number(meeting.id),
        meetingTitle: String(meeting.title),
        meetingDate: String(meeting.meeting_date),
        studentId: String(attendee.student_id),
        studentName: String(student?.full_name ?? "Siswa"),
        topicId: Number(meeting.topic_id),
        topicTitle: String(topic?.title ?? "Topik"),
        topicOrder: Number(topic?.order_index ?? 0),
        reportStatus: String(report?.status ?? "missing"),
        reportVersion: Number(report?.version ?? 0),
        competencies: parseCompetencies(report?.competencies),
        averageRating: computeAverageRating(report?.evaluation),
        hasSubmission: Boolean((submission && ["submitted", "resubmitted"].includes(String(submission.status))) || latestProject),
        projectReviewStatus: latestReview?.decision ?? (latestProject ? "pending" : "not_submitted"),
      };
    }));

  // Also surface every active-assignment submission even when no matching session exists.
  // These rows are informational only: without an assigned meeting/report they cannot be reviewed.
  const visiblePairs = new Set(targets.map((target) => `${target.studentId}:${target.topicId}`));
  const assignedStudentSet = new Set(assignedStudentIds);
  for (const [key, latestProject] of latestProjectByStudentTopic) {
    if (visiblePairs.has(key) || !assignedStudentSet.has(String(latestProject.student_id))) continue;
    const topic = (topics ?? []).find((row) => Number(row.id) === Number(latestProject.topic_id));
    if (!topic) continue;
    const student = (students ?? []).find((row) => row.id === latestProject.student_id);
    const review = reviewBySubmissionId.get(latestProject.id) ?? null;
    targets.push({
      meetingId: null,
      meetingTitle: "Belum ada sesi untuk topik ini",
      meetingDate: String(latestProject.submitted_at),
      studentId: String(latestProject.student_id),
      studentName: String(student?.full_name ?? "Siswa"),
      topicId: Number(latestProject.topic_id),
      topicTitle: String(topic.title),
      topicOrder: Number(topic.order_index ?? 0),
      reportStatus: "missing",
      reportVersion: 0,
      competencies: [],
      averageRating: null,
      hasSubmission: true,
      projectReviewStatus: review?.decision ?? "waiting_for_session",
    });
  }

  return targets.sort((a, b) =>
    new Date(b.meetingDate).getTime() - new Date(a.meetingDate).getTime()
  );
}

export async function getTutorReportDetail(tutorId: string, meetingId: number, studentId: string) {
  const admin = createSupabaseAdminClient();
  const operational = isOperationalLessonEngineEnabled();
  const { data: meeting, error: meetingError } = await admin
    .from("meetings")
    .select("id,title,meeting_date,topic_id,teacher_id,module_id,deleted_at,completion_status")
    .eq("id", meetingId).eq("teacher_id", tutorId)
    .maybeSingle();
  if (meetingError) fail("Unable to verify tutor meeting.");
  if (!meeting || meeting.deleted_at || !meeting.topic_id ||
      ["cancelled", "soft_deleted"].includes(String(meeting.completion_status ?? "scheduled"))) return null;

  const { data: attendee, error: attendeeError } = await admin
    .from("meeting_students").select("student_id")
    .eq("meeting_id", meetingId).eq("student_id", studentId).maybeSingle();
  if (attendeeError) fail("Unable to verify student meeting assignment.");
  if (!attendee) return null;

  const [
    { data: student, error: studentError },
    { data: topic, error: topicError },
    { data: report, error: reportError },
    { data: submission, error: submissionError },
    { data: projectSubmissions, error: projectSubmissionsError },
    { data: projectReviews, error: projectReviewsError },
    { data: reflection, error: reflectionError },
  ] = await Promise.all([
    admin.from("students").select("id,full_name").eq("id", studentId).maybeSingle(),
    admin.from("topics").select("id,title,order_index,module_id,status,published_at").eq("id", meeting.topic_id)
      .eq("status", "published").not("published_at", "is", null).maybeSingle(),
    admin.from(operational ? "session_reports" : "stage3_test_session_reports")
      .select("id,student_id,tutor_id,meeting_id,topic_id,taught_content,competencies,strengths,difficulties,feedback,next_practice,evaluation,tutor_note,status,version,submitted_at")
      .eq("meeting_id", meetingId).eq("student_id", studentId).maybeSingle(),
    admin.from(operational ? "lesson_engine_topic_submissions" : "stage3_test_student_topic_submissions")
      .select("submission_url,submission_note,status,submitted_at")
      .eq("student_id", studentId).eq("topic_id", meeting.topic_id).maybeSingle(),
    admin.from(operational ? "lesson_engine_project_submissions" : "stage4_test_project_submissions")
      .select("id,version,submission_url,submission_note,submitted_at")
      .eq("student_id", studentId).eq("topic_id", meeting.topic_id)
      .order("version", { ascending: false }).limit(20),
    admin.from(operational ? "lesson_engine_project_reviews" : "stage4_test_project_reviews")
      .select("submission_version_id,decision,feedback,reviewed_at,reviewed_by")
      .eq("student_id", studentId).eq("topic_id", meeting.topic_id)
      .order("reviewed_at", { ascending: false }).limit(20),
    operational
      ? admin.from("lesson_engine_student_topic_reflections")
          .select("learned_today,favorite_part,difficult_part,updated_at")
          .eq("student_id", studentId).eq("topic_id", meeting.topic_id).maybeSingle()
      : Promise.resolve({ data: null, error: null }),
  ]);
  if (studentError || topicError || reportError || submissionError || projectSubmissionsError || projectReviewsError) {
    fail("Unable to load tutor report.");
  }
  if (!student || !topic || (meeting.module_id && Number(meeting.module_id) !== Number(topic.module_id))) return null;
  const { data: topicModule, error: topicModuleError } = await admin.from("modules").select("id,title")
    .eq("id", topic.module_id).eq("is_active", true).maybeSingle();
  if (topicModuleError || !topicModule) return null;
  const { data: moduleAssignment, error: moduleAssignmentError } = await admin.from("student_modules").select("id")
    .eq("student_id", studentId).eq("module_id", topic.module_id).eq("status", "active").limit(1).maybeSingle();
  if (moduleAssignmentError) fail("Unable to verify student module enrollment.");
  if (!moduleAssignment) return null;

  const reflectionScopeAllowed = canTutorReadTopicReflection({
    tutorId,
    meetingTeacherId: String(meeting.teacher_id),
    studentId,
    attendeeStudentId: String(attendee.student_id),
    meetingTopicId: Number(meeting.topic_id),
    reflectionTopicId: Number(meeting.topic_id),
    hasActiveEnrollment: true,
  });

  return {
    meeting: { id: Number(meeting.id), title: String(meeting.title), date: String(meeting.meeting_date) },
    student: { id: studentId, name: String(student.full_name ?? "Siswa") },
    topic: { id: Number(topic.id), title: String(topic.title), order: Number(topic.order_index), moduleId: Number(topic.module_id) },
    module: { id: Number(topicModule.id), title: String(topicModule.title ?? "") },
    report: report ?? null,
    submission: submission ?? null,
    projectHistory: (projectSubmissions ?? []).map((row) => ({
      ...row,
      review: (projectReviews ?? []).find((review) => review.submission_version_id === row.id) ?? null,
    })).sort((a, b) => Number(a.version) - Number(b.version)),
    reflection: reflectionScopeAllowed && reflection ? {
      learnedToday: String(reflection.learned_today ?? ""),
      favoritePart: String(reflection.favorite_part ?? ""),
      difficultPart: String(reflection.difficult_part ?? ""),
      updatedAt: typeof reflection.updated_at === "string" ? reflection.updated_at : null,
    } : null,
    reflectionStorageReady: operational && !reflectionError && reflectionScopeAllowed,
  };
}
