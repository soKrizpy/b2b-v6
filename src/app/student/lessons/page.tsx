import { redirect } from "next/navigation";
import { AuthorizationError, requireStudent } from "@/lib/auth/require-admin";
import { getStudentQuestMap } from "@/lib/lesson-engine/quest-map";
import { getStudentEnrolledModules } from "@/lib/student/enrolled-modules";
import QuestMapPanel from "./quest-map-dialog";
import { logPerf } from "@/lib/perf-log";

export const dynamic = "force-dynamic";

export default async function StudentLessonsPage() {
  let user;
  try {
    ({ user } = await requireStudent());
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/student/login");
    throw error;
  }

  const startedAt = performance.now();
  const enrolledModules = await getStudentEnrolledModules(user.id);
  const activeModule = enrolledModules.find((module) => module.status === "active") ?? enrolledModules[0] ?? null;
  const quest = await getStudentQuestMap(user.id, activeModule ? Number(activeModule.id) : undefined);
  logPerf({
    event: "b2b_perf",
    route: "/student/lessons",
    phase: "quest_map",
    duration_ms: Math.round(performance.now() - startedAt),
    node_count: quest.nodes.length,
    completed_count: quest.completedCount,
    active_module: quest.activeModule,
  });

  return (
    <main className="page student-lessons-page quest-map-page">
      <header className="quest-map-header">
        <div>
          <p className="mpin-eyebrow">{quest.module?.title ? `QUEST MAP · ${quest.module.title.toUpperCase()}` : "QUEST MAP · MODUL BELAJAR"}</p>
          <h1>Petualangan Coding</h1>
          <p>Yuk, pilih satu misi dan buat sesuatu yang keren hari ini!</p>
        </div>
        <span className="quest-map-header-sticker" aria-hidden="true">
          <svg viewBox="0 0 88 88" fill="none">
            <path d="m44 8 8.5 21.5L75 38l-17 15.5L62 76 44 64 26 76l4-22.5L13 38l22.5-8.5L44 8Z" fill="currentColor" opacity=".18" />
            <path d="m44 16 6.5 17 18 6.5-13.5 12.5L58 70 44 60.5 30 70l3-18-13.5-12.5 18-6.5L44 16Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="69" cy="18" r="5" fill="currentColor" />
            <circle cx="17" cy="66" r="4" fill="currentColor" opacity=".65" />
          </svg>
        </span>
      </header>
      <div className="quest-map-content">
        <QuestMapPanel modules={enrolledModules} questNodes={quest.nodes} finalBossUnlocked={quest.finalBossUnlocked} />
      </div>
    </main>
  );
}
