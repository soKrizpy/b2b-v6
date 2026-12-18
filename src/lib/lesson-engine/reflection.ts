export const MAX_REFLECTION_ANSWER_LENGTH = 2000;

export type TopicReflectionAnswers = {
  learnedToday: string;
  favoritePart: string;
  difficultPart: string;
};

export function parseTopicReflectionAnswers(input: unknown):
  | { ok: true; value: TopicReflectionAnswers }
  | { ok: false; reason: string } {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, reason: "Jawaban refleksi tidak valid." };
  }
  const body = input as Record<string, unknown>;
  const fields = ["learnedToday", "favoritePart", "difficultPart"] as const;
  const value = {} as TopicReflectionAnswers;
  for (const field of fields) {
    const answer = body[field];
    if (typeof answer !== "string") return { ok: false, reason: "Isi ketiga kolom refleksi dengan teks." };
    if (answer.length > MAX_REFLECTION_ANSWER_LENGTH) return { ok: false, reason: "Jawaban refleksi maksimal 2.000 karakter." };
    value[field] = answer;
  }
  return { ok: true, value };
}

export function canTutorReadTopicReflection(scope: {
  tutorId: string; meetingTeacherId: string; studentId: string; attendeeStudentId: string;
  meetingTopicId: number; reflectionTopicId: number; hasActiveEnrollment: boolean;
}): boolean {
  return scope.tutorId === scope.meetingTeacherId
    && scope.studentId === scope.attendeeStudentId
    && scope.meetingTopicId === scope.reflectionTopicId
    && scope.hasActiveEnrollment;
}
