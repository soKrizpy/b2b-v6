import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { SCRATCH_BEGINNER_MODULE_ID, SCRATCH_INTERMEDIATE_MODULE_ID } from "@/lib/constants/curriculum";
import TopicEditor from "./topic-editor";
import ModuleDeleteButton from "./module-delete-button";

export const dynamic = "force-dynamic";

export default async function AdminLessonsPage(props: { searchParams?: Promise<{ topicId?: string }> }) {
  try { await requireAdmin(); }
  catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }
  const params: { topicId?: string } = await (props?.searchParams ?? Promise.resolve({}));
  const requestedTopicId = Number(params.topicId);
  const admin = createSupabaseAdminClient();
  const { data: moduleRows, error: moduleError } = await admin.from("modules")
    .select("id,title,description,is_active").or(`id.in.(${SCRATCH_BEGINNER_MODULE_ID},${SCRATCH_INTERMEDIATE_MODULE_ID}),title.ilike."Scratch Advance%",title.ilike."MIT App Inventor%",title.ilike."Python%"`).order("id", { ascending: true });
  if (moduleError) throw new Error("Modul belum dapat dimuat.");
  const moduleList = (moduleRows ?? []).map((row) => ({
    id: Number(row.id), title: String(row.title ?? ""), description: String(row.description ?? ""),
    isActive: row.is_active === true,
  }));
  const sections = await Promise.all(moduleList.map(async (module) => {
    const { data, error } = await admin.from("topics")
      .select("id,title,description,order_index,engine_topic_id,lesson_content")
      .eq("module_id", module.id).neq("status", "archived").order("order_index", { ascending: true });
    if (error) throw new Error("Materi belum dapat dimuat.");
    const topics = (data ?? []).map((row) => {
      const content = row.lesson_content && typeof row.lesson_content === "object"
        ? row.lesson_content as Record<string, unknown> : {};
      const project = content.project && typeof content.project === "object"
        ? content.project as Record<string, unknown> : {};
      return {
        id: Number(row.id), title: String(row.title), description: String(row.description ?? ""),
        orderIndex: Number(row.order_index), engineTopicId: String(row.engine_topic_id),
        project: {
          title: String(project.title ?? ""), description: String(project.description ?? ""),
          instructions: String(project.instructions ?? ""), referenceUrl: String(project.referenceUrl ?? ""),
        },
      };
    });
    return { module, topics };
  }));
  return <main className="page admin-lessons-page">
    <header className="admin-operations-header"><div><p className="mpin-eyebrow">BITS2BYTES · ADMIN</p><h1>Materi &amp; Proyek</h1><p>Kelola materi, proyek, dan informasi kurikulum tanpa mengubah progres siswa.</p></div></header>
    {sections.map(({ module, topics }) => {
      const hasRequestedTopic = topics.some((topic) => topic.id === requestedTopicId);
      const readOnly = module.title.startsWith("MIT App Inventor");
      return (
        <details key={module.id} className="admin-lesson-module-card admin-lesson-module-collapsible" open={hasRequestedTopic}>
          <summary className="admin-lesson-module-summary">
            <span>
              <span className="mpin-eyebrow">MODUL · {module.isActive ? "AKTIF" : "BELUM AKTIF"}</span>
              <strong className="admin-lesson-module-summary-title">{module.title}</strong>
            </span>
            <span className="admin-lesson-topic-count">{topics.length} topik</span>
          </summary>
          <div className="admin-lesson-module-body">
            {module.description && <p>{module.description}</p>}
            {!readOnly && <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
              <ModuleDeleteButton moduleId={module.id} moduleTitle={module.title} />
            </div>}
            <TopicEditor moduleTitle={module.title} topics={topics} initialSelectedId={Number.isSafeInteger(requestedTopicId) ? requestedTopicId : undefined} readOnly={readOnly} />
          </div>
        </details>
      );
    })}
  </main>;
}
