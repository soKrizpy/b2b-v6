import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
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
    .select("id,title,description,is_active").order("id", { ascending: true });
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
    {sections.map(({ module, topics }) => (
      <section key={module.id} className="admin-lesson-module-card" aria-labelledby={`module-title-${module.id}`}>
        <div className="admin-lesson-module-heading">
          <div>
            <p className="mpin-eyebrow">MODUL · {module.isActive ? "AKTIF" : "BELUM AKTIF"}</p>
            <h2 id={`module-title-${module.id}`}>{module.title}</h2>
            {module.description && <p>{module.description}</p>}
          </div>
          <div style={{ display: "grid", justifyItems: "end", gap: 8 }}>
            <span className="admin-lesson-topic-count">{topics.length} topik</span>
            <ModuleDeleteButton moduleId={module.id} moduleTitle={module.title} />
          </div>
        </div>
        <TopicEditor topics={topics} initialSelectedId={Number.isSafeInteger(requestedTopicId) ? requestedTopicId : undefined} />
      </section>
    ))}
  </main>;
}
