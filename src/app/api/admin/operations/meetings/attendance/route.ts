import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
export const runtime="nodejs";export const dynamic="force-dynamic";
const json=(status:number,body:Record<string,unknown>)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store, max-age=0",Pragma:"no-cache"}});
export async function POST(request:Request){
 if(!isSameOriginRequest(request))return json(403,{error:"Permintaan lintas situs ditolak."});
 if(!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))return json(415,{error:"Format permintaan tidak didukung."});
 const parsed=await readJsonBody(request,2048);
 if(!parsed.ok||!parsed.value||typeof parsed.value!=="object"||Array.isArray(parsed.value))return json(parsed.ok?400:parsed.reason==="too_large"?413:400,{error:"Data presensi tidak valid."});
 const body=parsed.value as Record<string,unknown>;const id=body.meetingStudentId;const rawStatus=body.attendanceStatus;
 const allowedStatuses=["hadir","telat","absen"] as const;
 if(!Number.isSafeInteger(id)||Number(id)<=0||typeof rawStatus!=="string"||!allowedStatuses.includes(rawStatus as typeof allowedStatuses[number]))return json(400,{error:"Pilih siswa dan status presensi yang valid."});
 const status=rawStatus as typeof allowedStatuses[number];
 try{
  await requireAdmin();const session=await createSupabaseServerClient();
  const {data,error}=await session.rpc("admin_record_meeting_attendance",{p_meeting_student_id:Number(id),p_attendance_status:status});
  if(error){if(error.code==="42501")return json(403,{error:"Akses Admin diperlukan untuk mencatat presensi."});if(error.code==="22023")return json(400,{error:"Status presensi tidak valid."});if(error.code==="P0002")return json(404,{error:"Data presensi tidak ditemukan."});if(error.code==="55000"||error.code==="40001")return json(409,{error:"Sesi sudah final atau berubah. Muat ulang daftar sesi."});return json(503,{error:"Presensi belum dapat disimpan."});}
  if(!data||typeof data!=="object")return json(503,{error:"Presensi belum dapat diverifikasi."});
  return json(200,{success:true,attendance:data as Record<string,unknown>});
 }catch(error){if(error instanceof AuthorizationError)return json(error.status,{error:"Akses Admin diperlukan."});return json(503,{error:"Layanan presensi sementara tidak tersedia."});}
}
