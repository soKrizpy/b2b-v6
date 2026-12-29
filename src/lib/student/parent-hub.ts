export type ParentHubProjectSubmission = {
  id: string;
  topic_id: number;
  version: number;
  submission_url: string | null;
  submission_note: string | null;
  submitted_at: string;
  review: {
    decision: "approved" | "revision_requested";
    feedback: string;
    reviewed_at: string;
  } | null;
};

export type ParentHubModuleTopicGroup<TTopic extends object> = {
  module: { id: string | number; title: string };
  topics: TTopic[];
};

/** Keeps module identity alongside each topic so repeated topic numbers remain unambiguous. */
export function addParentHubModuleContext<TTopic extends object>(
  moduleGroups: ParentHubModuleTopicGroup<TTopic>[],
): Array<TTopic & { moduleId: string; moduleTitle: string }> {
  return moduleGroups.flatMap(({ module, topics }) => topics.map((topic) => ({
    ...topic,
    moduleId: String(module.id),
    moduleTitle: module.title,
  })));
}

export function filterSubmittedParentHubReports<
  TReport extends { status: string; submitted_at: string | null },
>(reports: TReport[]): TReport[] {
  return reports.filter((report) =>
    report.status === "submitted" && typeof report.submitted_at === "string" && report.submitted_at.length > 0
  );
}

export type ParentHubProjectReviewRow = {
  submission_version_id: string;
  decision: string;
  feedback: string;
  reviewed_at: string;
};

export type ParentHubProjectSubmissionRow = Omit<ParentHubProjectSubmission, "review">;

export function attachParentHubProjectReviews(
  submissions: ParentHubProjectSubmissionRow[],
  reviews: ParentHubProjectReviewRow[],
): ParentHubProjectSubmission[] {
  const latestReviewBySubmission = new Map<string, ParentHubProjectReviewRow>();
  for (const review of reviews) {
    if (review.decision !== "approved" && review.decision !== "revision_requested") continue;
    const current = latestReviewBySubmission.get(review.submission_version_id);
    if (!current || Date.parse(review.reviewed_at) > Date.parse(current.reviewed_at)) {
      latestReviewBySubmission.set(review.submission_version_id, review);
    }
  }

  return submissions
    .slice()
    .sort((a, b) => a.topic_id - b.topic_id || a.version - b.version)
    .map((submission) => {
      const review = latestReviewBySubmission.get(submission.id);
      return {
        ...submission,
        review: review ? {
          decision: review.decision as "approved" | "revision_requested",
          feedback: review.feedback,
          reviewed_at: review.reviewed_at,
        } : null,
      };
    });
}


export type ParentHubAttendanceRow = {
  meeting_id: number | string;
  attendance_status: string | null;
  attendance_recorded_at: string | null;
};
export type ParentHubMeetingRow = {
  id: number | string;
  title: string | null;
  meeting_date: string;
};
export type ParentHubAttendanceItem = {
  meetingId: number;
  title: string;
  meetingDate: string;
  status: "hadir" | "telat" | "absen";
};
export function filterParentHubStudentRows<T extends { student_id: string }>(
  rows: T[],
  studentId: string,
): T[] {
  return rows.filter((row) => row.student_id === studentId);
}
export function buildParentHubAttendance(
  attendanceRows: ParentHubAttendanceRow[],
  meetings: ParentHubMeetingRow[],
) {
  const meetingsById = new Map(meetings.map((meeting) => [Number(meeting.id), meeting]));
  const items: ParentHubAttendanceItem[] = [];
  for (const row of attendanceRows) {
    if (!row.attendance_recorded_at) continue;
    if (row.attendance_status !== "hadir" && row.attendance_status !== "telat" && row.attendance_status !== "absen") continue;
    const meeting = meetingsById.get(Number(row.meeting_id));
    if (!meeting) continue;
    items.push({
      meetingId: Number(meeting.id),
      title: meeting.title?.trim() || "Sesi belajar",
      meetingDate: meeting.meeting_date,
      status: row.attendance_status,
    });
  }
  items.sort((a, b) => Date.parse(b.meetingDate) - Date.parse(a.meetingDate));
  return {
    totals: {
      hadir: items.filter((item) => item.status === "hadir").length,
      telat: items.filter((item) => item.status === "telat").length,
      absen: items.filter((item) => item.status === "absen").length,
    },
    recent: items.slice(0, 5),
  };
}
export type ParentHubMonthlyReport = {
  student_id: string;
  period: string;
  summary: string | null;
  status: string;
  published_at: string | null;
};
export function filterPublishedParentHubReports<T extends ParentHubMonthlyReport>(
  rows: T[],
  studentId: string,
): T[] {
  return rows.filter((row) =>
    row.student_id === studentId && row.status === "published" &&
    typeof row.published_at === "string" && row.published_at.length > 0
  ).sort((a, b) => b.period.localeCompare(a.period));
}
export type ParentHubFinalBossAttempt = {
  student_id: string;
  assessment_id: number | string;
  attempt_number: number;
  score: number;
  best_score: number;
  submitted_at: string;
};
export type ParentHubFinalBossModule = {
  id: number;
  title: string;
  assessmentId: number | null;
  attempts: number;
  bestScore: number | null;
  latestSubmittedAt: string | null;
  status: "Belum tersedia" | "Belum dicoba" | "Sudah dicoba";
};
export function buildParentHubFinalBossSummary(
  activeModules: Array<{ id: string | number; title: string }>,
  assessments: Array<{ id: number | string; module_id: number | string }>,
  attempts: ParentHubFinalBossAttempt[],
  studentId: string,
): ParentHubFinalBossModule[] {
  const activeIds = new Set(activeModules.map((module) => Number(module.id)));
  const moduleByAssessment = new Map(
    assessments.filter((assessment) => activeIds.has(Number(assessment.module_id)))
      .map((assessment) => [String(assessment.id), Number(assessment.module_id)]),
  );
  const safeAttempts = filterParentHubStudentRows(attempts, studentId)
    .filter((attempt) => moduleByAssessment.has(String(attempt.assessment_id)));
  return activeModules.map((module) => {
    const moduleId = Number(module.id);
    const assessment = assessments.find((candidate) => Number(candidate.module_id) === moduleId);
    const moduleAttempts = safeAttempts.filter((attempt) =>
      moduleByAssessment.get(String(attempt.assessment_id)) === moduleId
    );
    const bestScore = moduleAttempts.length
      ? Math.max(...moduleAttempts.map((attempt) => Number(attempt.best_score)))
      : null;
    const latest = moduleAttempts.slice().sort((a, b) =>
      Date.parse(b.submitted_at) - Date.parse(a.submitted_at)
    )[0];
    return {
      id: moduleId,
      title: module.title,
      assessmentId: assessment ? Number(assessment.id) : null,
      attempts: moduleAttempts.length,
      bestScore,
      latestSubmittedAt: latest?.submitted_at ?? null,
      status: !assessment ? "Belum tersedia" : moduleAttempts.length ? "Sudah dicoba" : "Belum dicoba",
    };
  });
}
