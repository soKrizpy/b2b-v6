export function removeLessonAnswerKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(removeLessonAnswerKeys);
  if (!value || typeof value !== "object") return value;
  const output: Record<string, unknown> = {};
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    if (/^(correctOption|correct_option|answer_index|answerIndex|correctAnswer|correct_answer)$/i.test(key)) {
      continue;
    }
    output[key] = removeLessonAnswerKeys(child);
  }
  return output;
}

function sanitizeFormativeCheck(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  if (typeof input.question !== "string" || !Array.isArray(input.options)) return null;
  return {
    question: input.question,
    options: input.options,
    // The formative check is intentionally client-evaluated, like the existing Scratch check.
    // Formal Quiz answer keys remain server-authoritative and are not returned here.
    correctOption: input.correctOption,
    correctFeedback: input.correctFeedback,
    incorrectFeedback: input.incorrectFeedback,
  };
}

export function sanitizeStudentLessonContent(content: Record<string, unknown>) {
  const formativeCheck = sanitizeFormativeCheck(content.formativeCheck);
  return {
    learningPath: removeLessonAnswerKeys(content.learningPath ?? []),
    ...(formativeCheck ? { formativeCheck } : {}),
    challenge: removeLessonAnswerKeys(content.challenge ?? []),
    project: removeLessonAnswerKeys(content.project ?? null),
    estimatedDurationMinutes: content.estimatedDurationMinutes ?? null,
    introduction: removeLessonAnswerKeys(content.introduction ?? null),
    objectives: removeLessonAnswerKeys(content.objectives ?? []),
    review: removeLessonAnswerKeys(content.review ?? null),
    completion: removeLessonAnswerKeys(content.completion ?? null),
  };
}
