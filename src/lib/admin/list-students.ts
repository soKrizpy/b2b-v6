import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type AdminListedStudent = {
  id: string;
  displayName: string;
  role: "student";
  whatsapp?: string;
  gradeLevel?: string;
};

export const ADMIN_STUDENTS_MAX_PAGE_SIZE = 25;

export type AdminStudentsPageResult = {
  students: AdminListedStudent[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

function escapeLikePattern(value: string): string {
  return value.replaceAll("\\", "\\\\").replaceAll("%", "\\%").replaceAll("_", "\\_");
}

async function hydrateStudentDetails(
  admin: ReturnType<typeof createSupabaseAdminClient>,
  profiles: Array<{ id: string; full_name: string | null }>,
): Promise<AdminListedStudent[]> {
  if (profiles.length === 0) return [];

  const studentIds = profiles.map((profile) => profile.id);
  const { data: studentDetails, error: studentsError } = await admin
    .from("students")
    .select("id, grade, whatsapp")
    .in("id", studentIds);

  if (studentsError || !Array.isArray(studentDetails)) {
    throw new Error("Unable to load student details.");
  }

  const detailsById = new Map(
    studentDetails.map((student) => [student.id, student]),
  );

  return profiles.map((profile) => {
    const details = detailsById.get(profile.id);
    return {
      id: profile.id,
      displayName: profile.full_name?.trim() || "Siswa tanpa nama",
      role: "student" as const,
      whatsapp: details?.whatsapp ?? undefined,
      gradeLevel: details?.grade ?? undefined,
    };
  });
}

/**
 * Loads only the fields rendered by the Admin student list.
 * This intentionally avoids per-account Auth lookups and does not read Auth
 * user records or MPIN fields. Call only after requireAdmin() verifies the trusted DB role.
 */
export async function listAdminStudents(): Promise<AdminListedStudent[]> {
  const admin = createSupabaseAdminClient();

  const { data: profiles, error: profilesError } = await admin
    .from("profiles")
    .select("id, full_name")
    .eq("role", "student")
    .order("full_name", { ascending: true });

  if (profilesError || !Array.isArray(profiles)) {
    throw new Error("Unable to load student profiles.");
  }

  return hydrateStudentDetails(admin, profiles);
}

/**
 * Paginated student list for /admin/students (strictly capped at 25 per page).
 * Never queries or exposes MPIN fields.
 */
export async function listAdminStudentsPage(options?: {
  page?: number;
  pageSize?: number;
  search?: string;
}): Promise<AdminStudentsPageResult> {
  const pageSize = Math.min(
    ADMIN_STUDENTS_MAX_PAGE_SIZE,
    Math.max(1, Math.trunc(options?.pageSize ?? ADMIN_STUDENTS_MAX_PAGE_SIZE)),
  );
  const requestedPage = Math.max(1, Math.trunc(options?.page ?? 1));
  const cleanSearch = options?.search?.trim() ?? "";

  const admin = createSupabaseAdminClient();
  const fetchSlice = async (targetPage: number) => {
    const from = (targetPage - 1) * pageSize;
    const to = from + pageSize - 1;
    let query = admin
      .from("profiles")
      .select("id, full_name", { count: "exact" })
      .eq("role", "student");
    if (cleanSearch) {
      query = query.ilike("full_name", `%${escapeLikePattern(cleanSearch)}%`);
    }
    const { data, count, error } = await query
      .order("full_name", { ascending: true })
      .range(from, to);

    if (error || !Array.isArray(data)) {
      throw new Error("Unable to load student profiles.");
    }
    return { data, total: count ?? data.length };
  };

  let { data: profiles, total } = await fetchSlice(requestedPage);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  let page = requestedPage;
  if (total > 0 && requestedPage > totalPages) {
    page = totalPages;
    ({ data: profiles, total } = await fetchSlice(page));
  }

  const students = await hydrateStudentDetails(admin, profiles);
  return { students, total, page, pageSize, totalPages };
}

/** Lightweight exact count for the Admin Overview; avoids loading every student row. */
export async function countAdminStudents(): Promise<number> {
  const admin = createSupabaseAdminClient();
  const { count, error } = await admin
    .from("profiles")
    .select("id", { count: "exact", head: true })
    .eq("role", "student");
  if (error || count === null) {
    throw new Error("Unable to count student profiles.");
  }
  return count;
}
