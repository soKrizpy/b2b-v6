import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";
import { getTutorReportDetail } from "@/lib/lesson-engine/tutor";
import TutorReportForm from "./report-form";

export const dynamic = "force-dynamic";

export default async function TutorReportPage({ params }: { params: Promise<{ meetingId: string; studentId: string }> }) {
  let user;
  try {
    ({ user } = await requireTeacher());
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/tutor/login");
    throw error;
  }

  const { meetingId: rawMeetingId, studentId } = await params;
  const meetingId = Number(rawMeetingId);
  if (!Number.isSafeInteger(meetingId) || meetingId <= 0) notFound();
  const detail = await getTutorReportDetail(user.id, meetingId, studentId);
  if (!detail) notFound();

  return <TutorReportForm
    meeting={detail.meeting}
    student={detail.student}
    topic={detail.topic}
    report={detail.report as {
      taught_content:string; competencies:unknown; strengths:string; difficulties:string;
      feedback:string; next_practice:string; status:string; version:number; submitted_at:string|null;
    } | null}
    submission={detail.submission}
    projectHistory={detail.projectHistory}
    reflection={detail.reflection}
    reflectionStorageReady={detail.reflectionStorageReady}
  />;
}
