import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type AssignmentPerson = { id: string; name: string; email?: string; whatsapp?: string };
export type AdminTutorAssignment = {
  id: string; tutorId: string; tutorName: string; studentId: string; studentName: string;
  status: "active" | "inactive"; createdAt: string; endedAt: string | null;
};

export async function getTutorAssignmentWorkspace(): Promise<{
  tutors: AssignmentPerson[]; students: AssignmentPerson[]; assignments: AdminTutorAssignment[];
}> {
  const admin = createSupabaseAdminClient();
  const profilesPromise = process.env.TUTOR_PASSWORD_V1_ENABLED === "true"
    ? admin.from("profiles").select("id,full_name,email,whatsapp,role")
        .in("role", ["teacher", "student"]).order("full_name", { ascending: true })
    : admin.from("profiles").select("id,full_name,email,role")
        .in("role", ["teacher", "student"]).order("full_name", { ascending: true });
  const [profilesResult, assignmentsResult] = await Promise.all([
    profilesPromise,
    admin.from("tutor_student_assignments")
      .select("id,tutor_id,student_id,status,created_at,ended_at")
      .order("created_at", { ascending: false }).limit(100),
  ]);
  if (profilesResult.error || !profilesResult.data) throw new Error("Unable to load assignment profiles.");
  if (assignmentsResult.error || !assignmentsResult.data) throw new Error("Unable to load tutor assignments.");

  const profileMap = new Map(profilesResult.data.map((profile) => [
    profile.id, { name: profile.full_name?.trim() || "Nama belum tersedia", role: profile.role },
  ]));
  const person = (id: string) => profileMap.get(id)?.name ?? "Profil tidak ditemukan";
  return {
    tutors: profilesResult.data.filter((p) => p.role === "teacher").map((p) => ({ id: p.id, name: person(p.id), email: p.email ?? undefined, whatsapp: "whatsapp" in p && typeof p.whatsapp === "string" ? p.whatsapp : undefined })),
    students: profilesResult.data.filter((p) => p.role === "student").map((p) => ({ id: p.id, name: person(p.id) })),
    assignments: assignmentsResult.data.map((row) => ({
      id: row.id, tutorId: row.tutor_id, tutorName: person(row.tutor_id),
      studentId: row.student_id, studentName: person(row.student_id),
      status: row.status === "active" ? "active" : "inactive",
      createdAt: row.created_at, endedAt: row.ended_at,
    })),
  };
}
