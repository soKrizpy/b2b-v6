import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type AdminCertificate = {
  id: number;
  certificateNumber: string;
  studentName: string;
  moduleTitle: string;
  score: number;
  tier: string;
  issueSource: string;
  issuedAt: string;
  issuerName: string | null;
  verificationPath: string;
};

export async function getAdminCertificates(): Promise<AdminCertificate[]> {
  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from("certificates")
    .select("id,student_id,module_id,score,tier,certificate_number,issued_at,issue_source,verification_token,issued_by")
    .order("issued_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(100);

  if (error || !data) throw new Error("Unable to load certificate records.");
  if (data.length === 0) return [];

  const studentIds = Array.from(new Set(data.map((row) => row.student_id)));
  const moduleIds = Array.from(new Set(data.map((row) => row.module_id)));
  const issuerIds = data.map((row) => row.issued_by).filter((id): id is string => Boolean(id));
  const profileIds = Array.from(new Set([...studentIds, ...issuerIds]));
  const [profilesResult, modulesResult] = await Promise.all([
    admin.from("profiles").select("id,full_name").in("id", profileIds),
    admin.from("modules").select("id,title").in("id", moduleIds),
  ]);

  if (profilesResult.error || !profilesResult.data || modulesResult.error || !modulesResult.data) {
    throw new Error("Unable to load certificate recipient details.");
  }

  const names = new Map(profilesResult.data.map((row) => [row.id, row.full_name?.trim() || "Nama belum tersedia"]));
  const modules = new Map(modulesResult.data.map((row) => [Number(row.id), row.title]));

  return data.map((row) => ({
    id: row.id,
    certificateNumber: row.certificate_number,
    studentName: names.get(row.student_id) ?? "Profil siswa tidak ditemukan",
    moduleTitle: modules.get(Number(row.module_id)) ?? "Modul tidak ditemukan",
    score: Number(row.score),
    tier: row.tier,
    issueSource: row.issue_source,
    issuedAt: row.issued_at,
    issuerName: row.issued_by ? names.get(row.issued_by) ?? "Akun penerbit tidak ditemukan" : null,
    verificationPath: `/verify/certificate/${row.verification_token}`,
  }));
}

export type AdminCertificateDetail = AdminCertificate & { verificationToken: string };

export async function getAdminCertificateById(id: number): Promise<AdminCertificateDetail | null> {
  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from("certificates")
    .select("id,student_id,module_id,score,tier,certificate_number,issued_at,issue_source,verification_token,issued_by")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error("Unable to load certificate record.");
  if (!data) return null;

  const profileIds = Array.from(new Set([data.student_id, data.issued_by].filter((value): value is string => Boolean(value))));
  const [profilesResult, moduleResult] = await Promise.all([
    admin.from("profiles").select("id,full_name").in("id", profileIds),
    admin.from("modules").select("id,title").eq("id", data.module_id).maybeSingle(),
  ]);

  if (profilesResult.error || !profilesResult.data || moduleResult.error) {
    throw new Error("Unable to load certificate details.");
  }

  const names = new Map(profilesResult.data.map((row) => [row.id, row.full_name?.trim() || "Nama belum tersedia"]));

  return {
    id: Number(data.id),
    certificateNumber: data.certificate_number,
    studentName: names.get(data.student_id) ?? "Profil siswa tidak ditemukan",
    moduleTitle: moduleResult.data?.title ?? "Modul tidak ditemukan",
    score: Number(data.score),
    tier: data.tier,
    issueSource: data.issue_source,
    issuedAt: data.issued_at,
    issuerName: data.issued_by ? names.get(data.issued_by) ?? "Akun penerbit tidak ditemukan" : null,
    verificationPath: `/verify/certificate/${data.verification_token}`,
    verificationToken: data.verification_token,
  };
}
