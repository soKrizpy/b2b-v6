import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  BEGIN_TO_SCRATCH_ASSESSMENT_ID,
  BEGIN_TO_SCRATCH_MODULE_ID,
  FINAL_BOSS_QUESTION_COUNT,
} from "@/lib/constants/curriculum";
import { getStudentQuestMap } from "@/lib/lesson-engine/quest-map";

export { BEGIN_TO_SCRATCH_ASSESSMENT_ID, FINAL_BOSS_QUESTION_COUNT };

export type FinalBossQuestion = {
  id: number;
  questionText: string;
  options: [string, string, string, string];
};

export type FinalBossAttempt = {
  attemptNumber: number;
  score: number;
  bestScore: number;
  totalQuestions: number;
  correctCount: number;
  submittedAt: string;
};

export async function getStudentFinalBoss(studentId: string) {
  const quest = await getStudentQuestMap(studentId);
  if (!quest.activeModule || !quest.finalBossUnlocked) {
    return { unlocked: false as const, title: "Ujian Modul Begin to Scratch", questions: [] as FinalBossQuestion[], attempts: [] as FinalBossAttempt[] };
  }

  const admin = createSupabaseAdminClient();
  const [
    { data: assessment, error: assessmentError },
    { data: questionRows, error: questionsError },
    { data: attemptRows, error: attemptsError },
  ] = await Promise.all([
    admin.from("module_assessments").select("id,title")
      .eq("id", BEGIN_TO_SCRATCH_ASSESSMENT_ID)
      .eq("module_id", BEGIN_TO_SCRATCH_MODULE_ID)
      .maybeSingle(),
    admin.from("module_assessment_questions")
      .select("id,question_text,option_a,option_b,option_c,option_d")
      .eq("assessment_id", BEGIN_TO_SCRATCH_ASSESSMENT_ID)
      .order("order_index", { ascending: true }),
    admin.from("module_assessment_attempts")
      .select("attempt_number,score,best_score,total_questions,correct_count,submitted_at")
      .eq("student_id", studentId)
      .eq("assessment_id", BEGIN_TO_SCRATCH_ASSESSMENT_ID)
      .order("attempt_number", { ascending: true }),
  ]);

  if (assessmentError || questionsError || attemptsError || !assessment) {
    throw new Error("Unable to load the Scratch Forest Final Boss.");
  }
  if (!questionRows || questionRows.length !== FINAL_BOSS_QUESTION_COUNT) {
    throw new Error("The Scratch Forest Final Boss must contain exactly 20 questions.");
  }

  return {
    unlocked: true as const,
    title: String(assessment.title),
    questions: questionRows.map((row) => ({
      id: Number(row.id),
      questionText: String(row.question_text),
      options: [String(row.option_a), String(row.option_b), String(row.option_c), String(row.option_d)] as [string, string, string, string],
    })),
    attempts: (attemptRows ?? []).map((row) => ({
      attemptNumber: Number(row.attempt_number),
      score: Number(row.score),
      bestScore: Number(row.best_score),
      totalQuestions: Number(row.total_questions),
      correctCount: Number(row.correct_count),
      submittedAt: String(row.submitted_at),
    })),
  };
}
