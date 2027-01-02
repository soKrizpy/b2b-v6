import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type AdminStudentModuleOption = { id: string; title: string; status: "active" | "paused" | null };
export type AdminStudentEditorData = {
  id: string; fullName: string; grade: string; whatsapp: string; modules: AdminStudentModuleOption[];
  activeModuleIds: string[];
};

export async function getAdminStudentEditor(studentId: string): Promise<AdminStudentEditorData | null> {
  const admin = createSupabaseAdminClient();
  const [profileResult, studentResult, modulesResult, assignmentsResult] = await Promise.all([
    admin.from("profiles").select("id,full_name,role").eq("id", studentId).maybeSingle(),
    admin.from("students").select("id,grade,whatsapp").eq("id", studentId).maybeSingle(),
    admin.from("modules").select("id,title").eq("is_active", true).order("title", { ascending: true }),
    admin.from("student_modules").select("module_id,status").eq("student_id", studentId),
  ]);
  if (profileResult.error || studentResult.error || modulesResult.error || assignmentsResult.error) throw new Error("Unable to load student editor data.");
  if (!profileResult.data || profileResult.data.role !== "student" || !studentResult.data) return null;
  const statusByModule = new Map((assignmentsResult.data ?? []).map((row) => [
    String(row.module_id), row.status === "active" ? "active" as const : "paused" as const,
  ]));
  return {
    id: studentId,
    fullName: profileResult.data.full_name?.trim() ?? "",
    grade: studentResult.data.grade ?? "",
    whatsapp: studentResult.data.whatsapp ?? "",
    modules: (modulesResult.data ?? []).map((module) => ({
      id: String(module.id), title: module.title, status: statusByModule.get(String(module.id)) ?? null,
    })),
    activeModuleIds: (assignmentsResult.data ?? []).filter(row => row.status === "active")
      .map(row => String(row.module_id))
      .filter(id => (modulesResult.data ?? []).some(module => String(module.id) === id)),
  };
}