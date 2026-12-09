import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";

export const runtime="nodejs";
export const dynamic="force-dynamic";
const json=(status:number,body:Record<string,unknown>)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store, max-age=0",Pragma:"no-cache"}});
export async function PUT(request:Request) {
  if(!isSameOriginRequest(request)) return json(403,{error:"Permintaan lintas situs ditolak."});
  if(!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return json(415,{error:"Format permintaan tidak didukung."});
  const parsed=await readJsonBody(request,2048);
  if(!parsed.ok||!parsed.value||typeof parsed.value!=="object"||Array.isArray(parsed.value)) return json(parsed.ok?400:parsed.reason==="too_large"?413:400,{error:"Data tarif tidak valid."});
  const body=parsed.value as Record<string,unknown>;
  const studentId=body.studentId;
  const amount=body.amountPerSession;
  if(typeof studentId!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(studentId)
    ||typeof amount!=="number"||!Number.isSafeInteger(amount)||amount<=0||amount>1000000000) return json(400,{error:"Pilih siswa dan tarif positif yang valid."});
  try {
    const {user}=await requireAdmin();
    const session=await createSupabaseServerClient();
    const {error}=await session.from("student_tariffs").upsert({
      student_id:studentId,amount_per_session:amount,currency:"IDR",updated_at:new Date().toISOString(),updated_by:user.id,
    },{onConflict:"student_id"});
    if(error) {
      if(error.code==="42501") return json(403,{error:"Akses Admin diperlukan untuk mengatur tarif."});
      if(error.code==="23503") return json(404,{error:"Siswa tidak ditemukan."});
      return json(503,{error:"Tarif belum dapat disimpan."});
    }
    return json(200,{success:true});
  } catch(error) {
    if(error instanceof AuthorizationError) return json(error.status,{error:"Akses Admin diperlukan."});
    return json(503,{error:"Layanan tarif sementara tidak tersedia."});
  }
}
