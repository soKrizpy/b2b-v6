import { describe, expect, it } from "vitest";
import { canTutorReadTopicReflection, MAX_REFLECTION_ANSWER_LENGTH, parseTopicReflectionAnswers } from "./reflection";

describe("topic reflection validation and tutor scope", () => {
  it("accepts three independent open-ended answers, including empty answers", () => {
    expect(parseTopicReflectionAnswers({ learnedToday: "Aku belajar gerak.", favoritePart: "Membuat sprite menari.", difficultPart: "" }))
      .toEqual({ ok: true, value: { learnedToday: "Aku belajar gerak.", favoritePart: "Membuat sprite menari.", difficultPart: "" } });
  });
  it("rejects non-text and answers above 2,000 characters", () => {
    expect(parseTopicReflectionAnswers({ learnedToday: 42, favoritePart: "", difficultPart: "" }).ok).toBe(false);
    expect(parseTopicReflectionAnswers({ learnedToday: "x".repeat(MAX_REFLECTION_ANSWER_LENGTH + 1), favoritePart: "", difficultPart: "" }))
      .toEqual({ ok: false, reason: "Jawaban refleksi maksimal 2.000 karakter." });
  });
  it("allows only the tutor, attendee, topic, and active enrollment in the exact session scope", () => {
    const scope = { tutorId: "tutor-a", meetingTeacherId: "tutor-a", studentId: "student-a", attendeeStudentId: "student-a", meetingTopicId: 29, reflectionTopicId: 29, hasActiveEnrollment: true };
    expect(canTutorReadTopicReflection(scope)).toBe(true);
    expect(canTutorReadTopicReflection({ ...scope, tutorId: "tutor-b" })).toBe(false);
    expect(canTutorReadTopicReflection({ ...scope, attendeeStudentId: "student-b" })).toBe(false);
    expect(canTutorReadTopicReflection({ ...scope, reflectionTopicId: 30 })).toBe(false);
    expect(canTutorReadTopicReflection({ ...scope, hasActiveEnrollment: false })).toBe(false);
  });
});
