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
