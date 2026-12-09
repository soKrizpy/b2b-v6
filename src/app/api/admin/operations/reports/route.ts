import {NextResponse} from "next/server";
import {AuthorizationError,requireAdmin} from "@/lib/auth/require-admin";
import {createSupabaseAdminClient} from "@/lib/supabase/admin";
import {isSameOriginRequest} from "@/lib/security/request-origin";
import {readJsonBody} from "@/lib/security/read-json-body";
import {parseMonthlyReportInput} from "@/lib/admin/monthly-report-validation";
import {isOperationalLessonEngineEnabled} from "@/lib/lesson-engine/storage";
export const runtime="nodejs";export const dynamic="force-dynamic";
const json=(status:number,body:Record<string,unknown>)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store, max-age=0",Pragma:"no-cache"}});
export async function POST(request:Request){
 if(!isSameOriginRequest(request))return json(403,{error:"Permintaan lintas situs ditolak."});
 if(!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))return json(415,{error:"Format permintaan tidak didukung."});
 const parsed=await readJsonBody(request,12000);if(!parsed.ok)return json(parsed.reason==="too_large"?413:400,{error:"Data laporan tidak valid."});
 const input=parseMonthlyReportInput(parsed.value);if(!input)return json(400,{error:"Isi laporan tidak valid. Publikasi memerlukan evaluasi, ringkasan, kekuatan, dan target berikutnya."});
 try{
  const {user}=await requireAdmin(),admin=createSupabaseAdminClient();const [year,month]=input.monthYear.split("-").map(Number);
  const start=new Date(Date.UTC(year,month-1,1)-7*3600000).toISOString(),end=new Date(Date.UTC(year,month,1)-7*3600000).toISOString();
  const {data:meetings,error:meetingError}=await admin.from("meetings").select("id").eq("completion_status","selesai").is("deleted_at",null).gte("meeting_date",start).lt("meeting_date",end).limit(1000);
  if(meetingError||!meetings?.length)return json(409,{error:"Belum ada sesi selesai pada periode ini."});
  const sourceResult=isOperationalLessonEngineEnabled()?await admin.from("session_reports").select("tutor_id").eq("student_id",input.studentId).eq("status","submitted").in("meeting_id",meetings.map(r=>Number(r.id))).order("submitted_at",{ascending:false}).limit(1):await admin.from("stage3_test_session_reports").select("tutor_id").eq("student_id",input.studentId).eq("status","submitted").in("meeting_id",meetings.map(r=>Number(r.id))).order("submitted_at",{ascending:false}).limit(1);
  const {data:source,error:sourceError}=sourceResult;
  if(sourceError)return json(503,{error:"Sumber laporan Tutor belum dapat diverifikasi."});if(!source?.length)return json(409,{error:"Siswa belum memiliki laporan sesi Tutor terkirim pada periode ini."});
  const {data,error}=await admin.rpc("admin_save_monthly_report",{p_actor_id:user.id,p_student_id:input.studentId,p_tutor_id:source[0].tutor_id,p_period:input.monthYear,p_rating:input.rating,p_summary:input.summary,p_strengths:input.strengths,p_next_goals:input.nextGoals,p_action:input.action});
  if(error){if(error.code==="42501")return json(403,{error:"Akses Admin diperlukan."});if(error.code==="55000")return json(409,{error:"Sumber laporan sesi tidak lagi memenuhi syarat."});return json(503,{error:"Laporan bulanan belum dapat disimpan."});}
  return json(200,{success:true,...data});
 }catch(error){if(error instanceof AuthorizationError)return json(error.status,{error:"Akses Admin diperlukan."});return json(503,{error:"Layanan laporan bulanan sementara tidak tersedia."});}
}
