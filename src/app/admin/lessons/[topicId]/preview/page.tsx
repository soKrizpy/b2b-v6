import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import StaffTopicPreview from "@/components/lesson-engine/staff-topic-preview";

export const dynamic = "force-dynamic";

export default async function AdminTopicPreviewPage({ params }: { params: Promise<{ topicId: string }> }) {
  try { await requireAdmin(); }
  catch (error) { if (error instanceof AuthorizationError) redirect("/admin/login"); throw error; }
  const topicId = Number((await params).topicId);
  if (!Number.isSafeInteger(topicId) || topicId <= 0) notFound();
  const admin = createSupabaseAdminClient();
  const { data: topic, error } = await admin.from("topics")
    .select("id,module_id,title,description,order_index,engine_topic_id,lesson_content,status")
    .eq("id", topicId).neq("status", "archived").maybeSingle();
  if (error) throw new Error("Materi belum dapat dimuat.");
  if (!topic) notFound();
  const lessonContent = topic.lesson_content && typeof topic.lesson_content === "object" && !Array.isArray(topic.lesson_content)
    ? topic.lesson_content as Record<string, unknown> : {};
  return <StaffTopicPreview roleLabel="ADMIN" backHref={"/admin/lessons?topicId=" + topicId} backLabel="Kembali ke pengelolaan materi"
    topic={{ id: Number(topic.id), module_id: Number(topic.module_id), title: String(topic.title), description: topic.description ? String(topic.description) : null, order_index: Number(topic.order_index), engine_topic_id: String(topic.engine_topic_id) }}
    lessonContent={lessonContent} />;
}
