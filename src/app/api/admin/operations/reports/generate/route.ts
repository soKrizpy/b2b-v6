import {NextResponse} from "next/server";
import {AuthorizationError,requireAdmin} from "@/lib/auth/require-admin";
import {isSameOriginRequest} from "@/lib/security/request-origin";
import {readJsonBody} from "@/lib/security/read-json-body";
import {getMonthlyReportWorkspace} from "@/lib/admin/monthly-reports";
import {generateGeminiMonthlyReportDraft,isGeminiMonthlyReportConfigured,geminiMonthlyReportErrorMessage} from "@/lib/ai/gemini-monthly-report";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const json=(status:number,body:Record<string,unknown>)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private,no-store,max-age=0",Pragma:"no-cache"}});
export async function POST(request:Request){
 if(!isSameOriginRequest(request))return json(403,{error:"Permintaan lintas situs ditolak."});
 if(!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))return json(415,{error:"Format permintaan tidak didukung."});
 const parsed=await readJsonBody(request,2000);
 if(!parsed.ok||!parsed.value||typeof parsed.value!=="object"||Array.isArray(parsed.value))return json(400,{error:"Data permintaan tidak valid."});
 const body=parsed.value as Record<string,unknown>;
 if(typeof body.studentId!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.studentId)||typeof body.monthYear!=="string"||!/^\d{4}-(0[1-9]|1[0-2])$/.test(body.monthYear))return json(400,{error:"Siswa atau periode laporan tidak valid."});
 try{
  await requireAdmin();
  if(!isGeminiMonthlyReportConfigured())return json(503,{error:"Gemini API key belum dipasang pada environment Preview."});
  const students=await getMonthlyReportWorkspace(body.monthYear),student=students.find(row=>row.studentId===body.studentId);
  if(!student?.sessions.length)return json(409,{error:"Tidak ada laporan sesi Tutor terkirim untuk siswa pada periode ini."});
  if(student.sessions.length>40)return json(413,{error:"Jumlah laporan sesi melebihi batas satu kali rangkuman."});
  const draft=await generateGeminiMonthlyReportDraft(student.sessions,[student.studentName,...student.sessions.map(session=>session.tutorName)]);
  return json(200,{success:true,...draft});
 }catch(error){
  if(error instanceof AuthorizationError)return json(error.status,{error:"Akses Admin diperlukan."});
  if(error instanceof Error&&error.message==="GEMINI_NOT_CONFIGURED")return json(503,{error:"Gemini API key belum dipasang pada environment Preview."});
  const message=geminiMonthlyReportErrorMessage(error),status=error instanceof Error&&error.message==="GEMINI_RATE_LIMIT"?429:502;
  return json(status,{error:message});
 }
}
