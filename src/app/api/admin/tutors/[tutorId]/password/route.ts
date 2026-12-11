import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { decryptTutorPassword, encryptTutorPassword, type TutorPasswordEnvelopeV1 } from "@/lib/security/tutor-password-envelope";

export const runtime="nodejs";
export const dynamic="force-dynamic";
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const json=(status:number,body:Record<string,unknown>)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store, max-age=0",Pragma:"no-cache"}});
function envelopeOf(value:unknown):TutorPasswordEnvelopeV1|null{const row=Array.isArray(value)?value[0]:value;if(!row||typeof row!=="object")return null;const e=(row as {envelope?:unknown}).envelope;return e&&typeof e==="object"?e as TutorPasswordEnvelopeV1:null;}
export async function POST(request:Request,context:{params:Promise<{tutorId:string}>}){
 if(!isSameOriginRequest(request))return json(403,{error:"Permintaan lintas situs ditolak."});
 try{
  const {user}=await requireAdmin();
  if(process.env.TUTOR_PASSWORD_V1_ENABLED!=="true")return json(503,{error:"Pengelolaan password Tutor belum diaktifkan."});
  const {tutorId}=await context.params;if(!UUID.test(tutorId))return json(400,{error:"ID Tutor tidak valid."});
  const admin=createSupabaseAdminClient();
  const {data,error}=await admin.rpc("admin_reveal_tutor_password_v1",{p_tutor_id:tutorId,p_actor_id:user.id});
  const envelope=envelopeOf(data);
  if(error||!envelope)return json(404,{error:"Password Tutor tidak tersedia atau akses ditolak."});
  const password=decryptTutorPassword({tutorId,envelope});
  return json(200,{success:true,tutorId,password});
 }catch(error){if(error instanceof AuthorizationError)return json(error.status,{error:"Akses Admin diperlukan."});return json(503,{error:"Password tidak dapat ditampilkan saat ini."});}
}
export async function PUT(request:Request,context:{params:Promise<{tutorId:string}>}){
 if(!isSameOriginRequest(request))return json(403,{error:"Permintaan lintas situs ditolak."});
 try{
  const {user}=await requireAdmin();
  if(process.env.TUTOR_PASSWORD_V1_ENABLED!=="true")return json(503,{error:"Pengelolaan password Tutor belum diaktifkan."});
  const {tutorId}=await context.params;if(!UUID.test(tutorId))return json(400,{error:"ID Tutor tidak valid."});
  const parsed=await readJsonBody(request,2048);if(!parsed.ok||!parsed.value||typeof parsed.value!=="object")return json(400,{error:"Data password tidak valid."});
  const password=(parsed.value as {password?:unknown}).password;
  if(typeof password!=="string"||password.length<12||password.length>128)return json(400,{error:"Password harus 12–128 karakter."});
  const admin=createSupabaseAdminClient();
  const {data:oldData,error:oldError}=await admin.rpc("admin_reveal_tutor_password_v1",{p_tutor_id:tutorId,p_actor_id:user.id});
  if(oldError)return json(503,{error:"Password lama belum dapat diperiksa."});
  const oldEnvelope=envelopeOf(oldData);
  if(oldEnvelope)decryptTutorPassword({tutorId,envelope:oldEnvelope});
  const envelope=encryptTutorPassword({tutorId,password});
  const {data:stored,error:storeError}=await admin.rpc("admin_update_tutor_password_v1",{p_tutor_id:tutorId,p_actor_id:user.id,p_envelope:envelope});
  if(storeError||stored!==true)return json(503,{error:"Password terenkripsi belum dapat disimpan."});
  const {error:authError}=await admin.auth.admin.updateUserById(tutorId,{password});
  if(authError){
    const rollback=oldEnvelope
      ? await admin.rpc("admin_update_tutor_password_v1",{p_tutor_id:tutorId,p_actor_id:user.id,p_envelope:oldEnvelope})
      : await admin.rpc("admin_delete_tutor_password_v1",{p_tutor_id:tutorId,p_actor_id:user.id});
    if(rollback.error || rollback.data!==true){
      return json(503,{error:"Password login gagal diperbarui dan sinkronisasi kredensial perlu pemeriksaan Admin."});
    }
    return json(503,{error:"Password login gagal diperbarui. Data terenkripsi berhasil dikembalikan ke kondisi sebelumnya."});
  }
  return json(200,{success:true,tutorId});
 }catch(error){if(error instanceof AuthorizationError)return json(error.status,{error:"Akses Admin diperlukan."});return json(503,{error:"Password Tutor belum dapat diperbarui."});}
}
