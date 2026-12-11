import { redirect } from "next/navigation";
import { AuthorizationError, requireStudent } from "@/lib/auth/require-admin";
import { getStudentQuestMap } from "@/lib/lesson-engine/quest-map";
import { getStudentEnrolledModules } from "@/lib/student/enrolled-modules";
import ModuleEnrollmentPanel from "./module-enrollment-panel";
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
          <p className="mpin-eyebrow">BITS2BYTES · PETUALANGAN CODING</p>
          <h1>Quest Map</h1>
          <p>Pilih petualanganmu, jelajahi setiap pulau, dan selesaikan misi bersama tutormu!</p>
        </div>
      </header>

      <div className="quest-map-content">
        <QuestMapPanel
          modules={enrolledModules}
          questNodes={quest.nodes}
          finalBossUnlocked={quest.finalBossUnlocked}
        />
        <ModuleEnrollmentPanel modules={enrolledModules} />
      </div>
    </main>
  );
}
