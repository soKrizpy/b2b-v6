import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import StaffTopicPreview from "@/components/lesson-engine/staff-topic-preview";

export const dynamic = "force-dynamic";

export default async function TutorTopicPreviewPage({ params }: { params: Promise<{ topicId: string }> }) {
  let user;
  try { ({ user } = await requireTeacher()); }
  catch (error) { if (error instanceof AuthorizationError) redirect("/tutor/login"); throw error; }
  const topicId = Number((await params).topicId);
  if (!Number.isSafeInteger(topicId) || topicId <= 0) notFound();
  const admin = createSupabaseAdminClient();
  const [{ data: ownedMeetings, error: meetingError }, { data: topic, error: topicError }] = await Promise.all([
    admin.from("meetings").select("id").eq("teacher_id", user.id).eq("topic_id", topicId).is("deleted_at", null)
      .not("completion_status", "in", '("cancelled","soft_deleted")').limit(1),
    admin.from("topics").select("id,module_id,title,description,order_index,engine_topic_id,lesson_content,status,published_at")
      .eq("id", topicId).eq("status", "published").not("published_at", "is", null).maybeSingle(),
  ]);
  if (meetingError || topicError) throw new Error("Materi belum dapat diverifikasi.");
  if (!ownedMeetings?.length || !topic) notFound();
  const lessonContent = topic.lesson_content && typeof topic.lesson_content === "object" && !Array.isArray(topic.lesson_content)
    ? topic.lesson_content as Record<string, unknown> : {};
  return <StaffTopicPreview roleLabel="TUTOR" backHref={"/tutor/classes/" + ownedMeetings[0].id} backLabel="Kembali ke ruang kelas"
    topic={{ id: Number(topic.id), module_id: Number(topic.module_id), title: String(topic.title), description: topic.description ? String(topic.description) : null, order_index: Number(topic.order_index), engine_topic_id: String(topic.engine_topic_id) }}
    lessonContent={lessonContent} />;
}
