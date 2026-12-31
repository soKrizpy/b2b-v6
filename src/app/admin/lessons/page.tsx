import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { SCRATCH_BEGINNER_MODULE_ID, SCRATCH_INTERMEDIATE_MODULE_ID } from "@/lib/constants/curriculum";
import TopicEditor from "./topic-editor";
import ModuleDeleteButton from "./module-delete-button";

export const dynamic = "force-dynamic";

function ProgramIcon({ name }: { name: "scratch" | "python" | "app-inventor" }) {
  return <svg className="admin-lesson-program-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    {name === "scratch" ? <><path d="M7 13 8.5 5l6 5M25 13 23.5 5l-6 5" /><path d="M6 17a10 10 0 0 0 20 0c0-5.5-4.5-9-10-9S6 11.5 6 17Z" /><path d="M12 17h.01M20 17h.01M13 22c2 1.5 4 1.5 6 0" /></> : name === "python" ? <><path d="M16 4c-5 0-7 2-7 6v4h9v3H8c-3 0-5 2-5 5s2 6 6 6h5v-5h-3" /><path d="M16 28c5 0 7-2 7-6v-4h-9v-3h10c3 0 5-2 5-5s-2-6-6-6h-5v5h3" /><path d="M13 8h.01M20 24h.01" /></> : <><rect x="8" y="3.5" width="16" height="25" rx="3" /><path d="M12 7h8M14 24.5h4" /><path d="m13 15 3-3 3 3M16 12v7" /></>}
  </svg>;
}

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
  const programs = [
    { key: "scratch", title: "Scratch", description: "Belajar logika dan kreativitas lewat pemrograman visual.", icon: "scratch" as const, match: (title: string) => title.startsWith("Scratch ") },
    { key: "python", title: "Python", description: "Belajar pemrograman teks, dari dasar hingga proyek tingkat lanjut.", icon: "python" as const, match: (title: string) => title.startsWith("Python ") },
    { key: "app-inventor", title: "MIT App Inventor", description: "Membuat aplikasi Android dengan blok pemrograman.", icon: "app-inventor" as const, match: (title: string) => title.startsWith("MIT App Inventor ") },
  ].map((program) => ({
    ...program,
    modules: sections.filter(({ module }) => program.match(module.title)),
  })).filter((program) => program.modules.length > 0);

  return <main className="page admin-lessons-page">
    <header className="admin-operations-header"><div><p className="mpin-eyebrow">BITS2BYTES · ADMIN</p><h1>Materi &amp; Proyek</h1><p>Kelola materi, proyek, dan informasi kurikulum tanpa mengubah progres siswa.</p></div></header>
    <div className="admin-lesson-program-grid">
      {programs.map((program) => {
        const programTopicCount = program.modules.reduce((total, item) => total + item.topics.length, 0);
        const programHasRequestedTopic = program.modules.some(({ topics }) => topics.some((topic) => topic.id === requestedTopicId));
        return <details key={program.key} className="admin-lesson-module-card admin-lesson-program-card" open={programHasRequestedTopic}>
          <summary className="admin-lesson-module-summary">
            <span style={{ display: "grid", gap: 6 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <ProgramIcon name={program.icon} />
                <strong className="admin-lesson-module-summary-title">{program.title}</strong>
              </span>
              <span style={{ fontSize: 13, fontWeight: 400, opacity: 0.78 }}>{program.description}</span>
            </span>
            <span className="admin-lesson-topic-count">{program.modules.length} jenjang · {programTopicCount} topik</span>
          </summary>
          <div className="admin-lesson-module-body">
            {program.modules.map(({ module, topics }) => {
              const hasRequestedTopic = topics.some((topic) => topic.id === requestedTopicId);
              const readOnly = module.title.startsWith("MIT App Inventor");
              const level = module.title.replace(program.title, "").trim() || module.title;
              return <details key={module.id} open={hasRequestedTopic} style={{ padding: "14px 0", borderBottom: "1px solid var(--border, rgba(127,127,127,.22))" }}>
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, cursor: "pointer", listStylePosition: "inside" }}>
                  <span style={{ display: "inline-flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                    <strong>{level}</strong>
                    <span className="mpin-eyebrow">{module.isActive ? "AKTIF" : "BELUM AKTIF"}</span>
                  </span>
                  <span className="admin-lesson-topic-count">{topics.length} topik</span>
                </summary>
                <div style={{ paddingTop: 14 }}>
                  {module.description && <p>{module.description}</p>}
                  {!readOnly && <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
                    <ModuleDeleteButton moduleId={module.id} moduleTitle={module.title} />
                  </div>}
                  <TopicEditor moduleTitle={module.title} topics={topics} initialSelectedId={Number.isSafeInteger(requestedTopicId) ? requestedTopicId : undefined} readOnly={readOnly} />
                </div>
              </details>;
            })}
          </div>
        </details>;
      })}
    </div>
  </main>;
}
