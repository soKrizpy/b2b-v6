import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireStudent } from "@/lib/auth/require-admin";
import { getStudentQuizData } from "@/lib/lesson-engine/quiz";
import QuizRunner from "./quiz-runner";

export const dynamic = "force-dynamic";

export default async function StudentTopicQuizPage({ params }: { params: Promise<{ topicId: string }> }) {
  let user;
  try {
    ({ user } = await requireStudent());
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/student/login");
    throw error;
  }

  const { topicId: rawTopicId } = await params;
  const topicId = Number(rawTopicId);
  if (!Number.isSafeInteger(topicId) || topicId <= 0) notFound();
  const data = await getStudentQuizData(user.id, topicId);
  if (!data) notFound();

  return <QuizRunner
    topic={data.topic}
    questions={data.questions}
    attempts={data.attempts}
    bestScore={data.bestScore}
    feedbackToken={data.feedbackToken}
    questionIndex={data.questionIndex}
    savedAnswers={data.savedAnswers}
    resumeFeedback={data.resumeFeedback}
  />;
}
