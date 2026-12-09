import { FINAL_BOSS_QUESTION_COUNT } from "@/lib/constants/curriculum";

const ANSWER_LETTERS = ["A", "B", "C", "D"] as const;

export function scoreFinalBossAnswers(correctOptions: string[], answers: number[]) {
  if (correctOptions.length !== FINAL_BOSS_QUESTION_COUNT || answers.length !== FINAL_BOSS_QUESTION_COUNT ||
      correctOptions.some((option) => !ANSWER_LETTERS.includes(option as (typeof ANSWER_LETTERS)[number])) ||
      answers.some((answer) => !Number.isInteger(answer) || answer < 0 || answer > 3)) {
    throw new Error("Final Boss answers are invalid.");
  }
  const correctCount = correctOptions.reduce(
    (total, option, index) => total + (ANSWER_LETTERS[answers[index]] === option ? 1 : 0),
    0,
  );
  return { correctCount, score: Math.round((correctCount / FINAL_BOSS_QUESTION_COUNT) * 100) };
}
