import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireStudent } from "@/lib/auth/require-admin";
import { getReleasedTopicWorkspace } from "@/lib/lesson-engine/student";
import LessonWorkspace from "./workspace";

export const dynamic = "force-dynamic";

export default async function StudentLessonPage({ params }: { params: Promise<{ topicId: string }> }) {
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

  const workspace = await getReleasedTopicWorkspace(user.id, topicId);
  if (!workspace) notFound();

  return <LessonWorkspace
    topic={workspace.topic}
    content={workspace.content as {
      learningPath: Array<{id?:string;type?:string;title?:string;content?:string;explanation?:string;code?:string;instructions?:string;options?:string[];xp?:number}>;
      formativeCheck?: unknown;
      challenge: Array<{title?:string;instructions?:string;submission_type?:string;xp?:number}>;
      project?: { title?: string; description?: string; instructions?: string; referenceUrl?: string } | null;
      estimatedDurationMinutes: number | null;
      introduction?: { title?: string; description?: string; analogy?: string } | null;
      objectives?: string[] | null;
      review?: { learned?: string[]; keyConcepts?: string[] } | null;
      completion?: { title?: string; achievement?: string } | null;
    }}
    stages={workspace.stages as Array<{stage_key:"brief"|"materials"|"practice"|"check"|"challenge"|"submission";status:"in_progress"|"completed"|"skipped";check_answers?:string[]}>}
    submission={workspace.submission}
    projectHistory={workspace.projectHistory}
    reflection={workspace.reflection}
    reflectionStorageReady={workspace.reflectionStorageReady}
    quizUnlocked={workspace.quizUnlocked}
  />;
}
