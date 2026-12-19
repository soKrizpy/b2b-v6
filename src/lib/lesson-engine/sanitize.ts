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

export function sanitizeStudentLessonContent(content: Record<string, unknown>) {
  return {
    learningPath: removeLessonAnswerKeys(content.learningPath ?? []),
    challenge: removeLessonAnswerKeys(content.challenge ?? []),
    project: removeLessonAnswerKeys(content.project ?? null),
    estimatedDurationMinutes: content.estimatedDurationMinutes ?? null,
    introduction: removeLessonAnswerKeys(content.introduction ?? null),
    objectives: removeLessonAnswerKeys(content.objectives ?? []),
    review: removeLessonAnswerKeys(content.review ?? null),
    completion: removeLessonAnswerKeys(content.completion ?? null),
  };
}
