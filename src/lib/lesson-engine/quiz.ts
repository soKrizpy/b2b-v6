import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  QUIZ_MAX_ATTEMPTS,
  QUIZ_OPTION_COUNT,
  QUIZ_QUESTION_COUNT,
} from "@/lib/constants/curriculum";
import { getReleasedTopicIdsForTopic } from "@/lib/lesson-engine/student";
import { isCompleteTutorReport } from "@/lib/lesson-engine/report-validation";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";


function quizFeedbackSigningKey() {
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("Quiz feedback signing key is not configured.");
  return key;
}

export function createQuizFeedbackToken(
  studentId: string, topicId: number, attemptCount: number, questionIndex: number, quizFingerprint: string,
) {
  const payload = Buffer.from(JSON.stringify({ studentId, topicId, attemptCount, questionIndex, quizFingerprint })).toString("base64url");
  const signature = createHmac("sha256", quizFeedbackSigningKey()).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function verifyQuizFeedbackToken(
  token: string, studentId: string, topicId: number, attemptCount: number, questionIndex: number, quizFingerprint: string,
) {
  const [payload, suppliedSignature, extra] = token.split(".");
  if (!payload || !suppliedSignature || extra !== undefined) return false;
  const expectedSignature = createHmac("sha256", quizFeedbackSigningKey()).update(payload).digest();
  let supplied: Buffer;
  try { supplied = Buffer.from(suppliedSignature, "base64url"); } catch { return false; }
  if (supplied.length !== expectedSignature.length || !timingSafeEqual(supplied, expectedSignature)) return false;
  try {
    const value = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as Record<string, unknown>;
    return value.studentId === studentId && value.topicId === topicId &&
      value.attemptCount === attemptCount && value.questionIndex === questionIndex &&
      value.quizFingerprint === quizFingerprint;
  } catch { return false; }
}

export function isQuizFeedbackCurrent(
  feedback: unknown,
  question: { options: string[]; answer_index: number; explanation: string },
  selectedAnswer: number,
) {
  if (!feedback || typeof feedback !== "object" || Array.isArray(feedback)) return false;
  const value = feedback as Record<string, unknown>;
  return value.correctAnswer === question.options[question.answer_index] &&
    value.explanation === question.explanation &&
    typeof value.isCorrect === "boolean" &&
    value.isCorrect === (selectedAnswer === question.answer_index);
}

function fail(message: string): never {
  throw new Error(message);
}

export async function getStudentQuizData(studentId: string, topicId: number) {
  if (!Number.isSafeInteger(topicId) || topicId <= 0) return null;
  const releasedIds = await getReleasedTopicIdsForTopic(studentId, topicId);
  if (!releasedIds.includes(topicId)) return null;

  const admin = createSupabaseAdminClient();
  const operational = isOperationalLessonEngineEnabled();
  const [{ data: topic, error: topicError }, { data: submission, error: submissionError },
    { data: report, error: reportError }, { data: attempts, error: attemptsError }] = await Promise.all([
    admin.from("topics").select("id,title,lesson_content")
      .eq("id", topicId)
      .eq("status", "published").not("published_at", "is", null).maybeSingle(),
    admin.from(operational ? "lesson_engine_topic_submissions" : "stage3_test_student_topic_submissions").select("id,status")
      .eq("student_id", studentId).eq("topic_id", topicId).maybeSingle(),
    admin.from(operational ? "session_reports" : "stage3_test_session_reports").select("id,status,evaluation,tutor_note,submitted_at")
      .eq("student_id", studentId).eq("topic_id", topicId)
      .eq("status", "submitted").not("submitted_at", "is", null).limit(1).maybeSingle(),
    admin.from(operational ? "lesson_engine_topic_quiz_attempts" : "stage3_test_topic_quiz_attempts").select("id,attempt_num,score,submitted_at")
      .eq("student_id", studentId).eq("topic_id", topicId).order("attempt_num", { ascending: true }),
  ]);
  if (topicError || submissionError || reportError || attemptsError) fail("Unable to verify Quiz access.");
  if (!topic || !submission || !["submitted", "resubmitted"].includes(String(submission.status)) || !isCompleteTutorReport(report)) return null;

  const rawQuiz = (topic.lesson_content as Record<string, unknown> | null)?.quiz;
  if (!Array.isArray(rawQuiz) || rawQuiz.length !== QUIZ_QUESTION_COUNT) fail("Published Quiz content is invalid.");
  const questions = rawQuiz.map((item, index) => {
    const question = item as Record<string, unknown>;
    if (typeof question.question !== "string" || !Array.isArray(question.options) || question.options.length !== QUIZ_OPTION_COUNT ||
        question.options.some((option) => typeof option !== "string") ||
        !Number.isInteger(question.answer_index) || Number(question.answer_index) < 0 ||
        Number(question.answer_index) >= QUIZ_OPTION_COUNT || typeof question.explanation !== "string") {
      fail("Published Quiz content is invalid.");
    }
    return {
      id: index + 1,
      question: question.question,
      options: question.options as string[],
    };
  });

  const quizFingerprint = createHash("sha256").update(JSON.stringify(rawQuiz)).digest("base64url");
  const attemptRows = attempts ?? [];
  let progress: {
    current_question_index: number;
    answers: unknown;
    last_feedback_question_index: number | null;
    last_feedback: unknown;
  } | null = null;

  if (attemptRows.length < QUIZ_MAX_ATTEMPTS) {
    const attemptNum = attemptRows.length + 1;
    const { error: initializeError } = await admin
      .from(operational ? "lesson_engine_topic_quiz_feedback_progress" : "stage3_test_topic_quiz_feedback_progress")
      .upsert({
        student_id: studentId,
        topic_id: topicId,
        attempt_num: attemptNum,
      }, {
        onConflict: "student_id,topic_id,attempt_num",
        ignoreDuplicates: true,
      });
    if (initializeError) fail("Unable to initialize Quiz progress.");

    const { data: progressRow, error: progressError } = await admin
      .from(operational ? "lesson_engine_topic_quiz_feedback_progress" : "stage3_test_topic_quiz_feedback_progress")
      .select("current_question_index,answers,last_feedback_question_index,last_feedback")
      .eq("student_id", studentId)
      .eq("topic_id", topicId)
      .eq("attempt_num", attemptNum)
      .maybeSingle();
    if (progressError || !progressRow) fail("Unable to load Quiz progress.");
    progress = progressRow;

    // A published Quiz can be edited while an older in-progress attempt still exists.
    // Never resume its feedback against the new question text/options.
    const feedbackIndex = progressRow.last_feedback_question_index;
    if (feedbackIndex !== null && feedbackIndex !== undefined) {
      const currentQuestion = rawQuiz[Number(feedbackIndex)] as Record<string, unknown> | undefined;
      const feedbackIsCurrent = currentQuestion && isQuizFeedbackCurrent(progressRow.last_feedback, {
        options: currentQuestion.options as string[],
        answer_index: Number(currentQuestion.answer_index),
        explanation: String(currentQuestion.explanation),
      }, Number((progressRow.answers as unknown[])[Number(feedbackIndex)]));
      if (!feedbackIsCurrent) {
        const { error: resetError } = await admin
          .from(operational ? "lesson_engine_topic_quiz_feedback_progress" : "stage3_test_topic_quiz_feedback_progress")
          .update({
            current_question_index: 0,
            answers: [],
            last_feedback_question_index: null,
            last_feedback: null,
            updated_at: new Date().toISOString(),
          })
          .eq("student_id", studentId)
          .eq("topic_id", topicId)
          .eq("attempt_num", attemptNum)
          .is("completed_at", null);
        if (resetError) fail("Unable to refresh outdated Quiz progress.");
        progress = {
          current_question_index: 0,
          answers: [],
          last_feedback_question_index: null,
          last_feedback: null,
        };
      }
    }
  }

  const currentQuestionIndex = Number(progress?.current_question_index ?? 0);
  const savedAnswers = Array.isArray(progress?.answers)
    ? progress.answers.map((answer) => Number(answer))
    : [];
  const resumeFeedbackValue = progress?.last_feedback;
  const resumeFeedback = progress && resumeFeedbackValue && typeof resumeFeedbackValue === "object"
    && !Array.isArray(resumeFeedbackValue) && progress.last_feedback_question_index !== null
    ? {
        questionIndex: Number(progress.last_feedback_question_index),
        isCorrect: Boolean((resumeFeedbackValue as Record<string, unknown>).isCorrect),
        correctAnswer: String((resumeFeedbackValue as Record<string, unknown>).correctAnswer ?? ""),
        explanation: String((resumeFeedbackValue as Record<string, unknown>).explanation ?? ""),
      }
    : null;

  return {
    topic: { id: Number(topic.id), title: String(topic.title) },
    questions: attemptRows.length < QUIZ_MAX_ATTEMPTS ? questions : [],
    questionIndex: currentQuestionIndex,
    savedAnswers,
    resumeFeedback,
    feedbackToken: attemptRows.length < QUIZ_MAX_ATTEMPTS && currentQuestionIndex < QUIZ_QUESTION_COUNT
      ? createQuizFeedbackToken(studentId, topicId, attemptRows.length, currentQuestionIndex, quizFingerprint)
      : null,
    attempts: attemptRows.map((row) => ({
      attemptNumber: Number(row.attempt_num),
      score: Number(row.score),
      submittedAt: String(row.submitted_at),
    })),
    attemptCount: attemptRows.length,
    bestScore: attemptRows.length ? Math.max(...attemptRows.map((row) => Number(row.score))) : null,
    // Server-side only: hash of the exact published Quiz content, used to reject stale feedback tokens.
    quizFingerprint,
  };
}

export async function getQuizAttemptSnapshot(studentId: string, attemptId: string) {
  const admin = createSupabaseAdminClient();
  const operational = isOperationalLessonEngineEnabled();
  const { data: attempt, error: attemptError } = await admin
    .from(operational ? "lesson_engine_topic_quiz_attempts" : "stage3_test_topic_quiz_attempts")
    .select("id,topic_id,score,attempt_num,submitted_at")
    .eq("id", attemptId).eq("student_id", studentId).maybeSingle();
  if (attemptError || !attempt) return null;

  const { data: snapshot, error: snapshotError } = await admin
    .from(operational ? "lesson_engine_topic_quiz_attempt_snapshots" : "stage3_test_topic_quiz_attempt_snapshots")
    .select("quiz_snapshot")
    .eq("attempt_id", attemptId).maybeSingle();
  if (snapshotError || !snapshot) return null;

  const quizSnapshot = snapshot.quiz_snapshot as { quizVersion?: number | null; questions?: unknown[] };
  const questions = Array.isArray(quizSnapshot.questions) ? quizSnapshot.questions.map((value, index) => {
    const question = value as Record<string, unknown>;
    return {
      id: index + 1,
      question: String(question.question ?? ""),
      options: Array.isArray(question.options) ? question.options : [],
      explanation: String(question.explanation ?? ""),
    };
  }) : [];

  return {
    attemptNumber: Number(attempt.attempt_num),
    score: Number(attempt.score),
    submittedAt: String(attempt.submitted_at),
    quizVersion: quizSnapshot.quizVersion ?? null,
    questions,
  };
}

export async function getStudentQuizAnswerFeedback(
  studentId: string,
  topicId: number,
  questionIndex: number,
  answerIndex: number,
  feedbackToken: string,
) {
  if (!Number.isSafeInteger(questionIndex) || questionIndex < 0 || questionIndex >= QUIZ_QUESTION_COUNT ||
      !Number.isSafeInteger(answerIndex) || answerIndex < 0 || answerIndex >= QUIZ_OPTION_COUNT) return null;

  const quiz = await getStudentQuizData(studentId, topicId);
  if (!quiz || quiz.attemptCount >= QUIZ_MAX_ATTEMPTS ||
      !verifyQuizFeedbackToken(feedbackToken, studentId, topicId, quiz.attemptCount, questionIndex, quiz.quizFingerprint)) return null;

  if (quiz.questionIndex !== questionIndex) return null;

  const admin = createSupabaseAdminClient();
  const operational = isOperationalLessonEngineEnabled();
  const { data, error } = await admin.rpc(operational ? "lesson_engine_record_quiz_feedback" : "stage3_test_record_quiz_feedback", {
    p_student_id: studentId,
    p_topic_id: topicId,
    p_attempt_num: quiz.attemptCount + 1,
    p_question_index: questionIndex,
    p_answer_index: answerIndex,
  });
  if (error || !data || typeof data !== "object") return null;
  const result = data as { feedback?: unknown };
  if (!result.feedback || typeof result.feedback !== "object" || Array.isArray(result.feedback)) return null;
  const feedback = result.feedback as Record<string, unknown>;
  if (typeof feedback.isCorrect !== "boolean" ||
      typeof feedback.correctAnswer !== "string" ||
      typeof feedback.explanation !== "string") return null;

  return {
    isCorrect: feedback.isCorrect,
    correctAnswer: feedback.correctAnswer,
    explanation: feedback.explanation,
    nextToken: questionIndex < QUIZ_QUESTION_COUNT - 1
      ? createQuizFeedbackToken(studentId, topicId, quiz.attemptCount, questionIndex + 1, quiz.quizFingerprint)
      : null,
  };
}

