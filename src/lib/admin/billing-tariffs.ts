import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type BillingTariffRow = {
  studentId: string;
  studentName: string;
  amountPerSession: number | null;
  updatedAt: string | null;
};

export async function getBillingTariffs(): Promise<BillingTariffRow[]> {
  const admin = createSupabaseAdminClient();
  const { data: profiles, error: profilesError } = await admin
    .from("profiles").select("id,full_name").eq("role","student").order("full_name",{ascending:true});
  if (profilesError || !profiles) throw new Error("Unable to load student list for tariffs.");
  if (!profiles.length) return [];
  const { data: tariffs, error: tariffsError } = await admin
    .from("student_tariffs").select("student_id,amount_per_session,updated_at")
    .in("student_id",profiles.map((profile)=>profile.id));
  if (tariffsError || !tariffs) throw new Error("Unable to load student tariffs.");
  const byStudent = new Map(tariffs.map((tariff)=>[tariff.student_id,tariff]));
  return profiles.map((profile)=> {
    const tariff=byStudent.get(profile.id);
    return {studentId:profile.id,studentName:profile.full_name?.trim()||"Siswa tanpa nama",
      amountPerSession:tariff?Number(tariff.amount_per_session):null,updatedAt:tariff?.updated_at??null};
  });
}
