import {NextResponse} from "next/server";
import {AuthorizationError,requireAdmin} from "@/lib/auth/require-admin";
import {createSupabaseServerClient} from "@/lib/supabase/server";
import {isSameOriginRequest} from "@/lib/security/request-origin";
import {readJsonBody} from "@/lib/security/read-json-body";
export const runtime="nodejs";export const dynamic="force-dynamic";
const json=(status:number,body:Record<string,unknown>)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store, max-age=0",Pragma:"no-cache"}});
export async function POST(request:Request){
 if(!isSameOriginRequest(request))return json(403,{error:"Permintaan lintas situs ditolak."});
 if(!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))return json(415,{error:"Format permintaan tidak didukung."});
 const parsed=await readJsonBody(request,4096);
 if(!parsed.ok||!parsed.value||typeof parsed.value!=="object"||Array.isArray(parsed.value))return json(parsed.ok?400:parsed.reason==="too_large"?413:400,{error:"Data perubahan status sesi tidak valid."});
 const body=parsed.value as Record<string,unknown>;const meetingId=body.meetingId,targetStatus=body.targetStatus,reason=body.reason;
 const status=targetStatus as "selesai"|"terlewat"|"cancelled";
 if(typeof meetingId!=="number"||!Number.isSafeInteger(meetingId)||meetingId<=0||!["selesai","terlewat","cancelled"].includes(String(targetStatus))||typeof reason!=="string"||reason.length>500||(targetStatus!=="selesai"&&reason.trim().length<5))return json(400,{error:"Status atau alasan perubahan tidak valid."});
 try{
  await requireAdmin();const session=await createSupabaseServerClient();
  const {data,error}=await session.rpc("admin_transition_meeting",{p_meeting_id:meetingId,p_target_status:status,p_reason:reason.trim()});
  if(error){
   if(error.code==="42501")return json(403,{error:"Akses Admin diperlukan."});
   if(error.code==="P0002")return json(404,{error:"Sesi tidak ditemukan."});
   if(error.code==="23514")return json(409,{error:"Presensi semua siswa harus dicatat sebelum sesi dapat diselesaikan."});
   if(error.code==="55000")return json(409,{error:"Sesi sudah final atau berubah. Status final tidak dapat dibuka kembali."});
   if(error.code==="22023")return json(400,{error:"Alasan perubahan tidak valid."});
   return json(503,{error:"Status sesi belum dapat diperbarui."});
  }
  return json(200,{success:true,meeting:data});
 }catch(error){if(error instanceof AuthorizationError)return json(error.status,{error:"Akses Admin diperlukan."});return json(503,{error:"Layanan operasional sementara tidak tersedia."});}
}
