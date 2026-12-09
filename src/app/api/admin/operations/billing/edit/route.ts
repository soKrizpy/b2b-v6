import {NextResponse} from "next/server";
import {AuthorizationError,requireAdmin} from "@/lib/auth/require-admin";
import {createSupabaseServerClient} from "@/lib/supabase/server";
import {isSameOriginRequest} from "@/lib/security/request-origin";
import {readJsonBody} from "@/lib/security/read-json-body";
export const runtime="nodejs";export const dynamic="force-dynamic";
const maxAmount=2147483647;
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const json=(status:number,body:Record<string,unknown>)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store, max-age=0",Pragma:"no-cache"}});
function isAmount(value:unknown):value is number{return typeof value==="number"&&Number.isSafeInteger(value)&&value>=0&&value<=maxAmount;}
export async function POST(request:Request){
 if(!isSameOriginRequest(request))return json(403,{error:"Permintaan lintas situs ditolak."});
 if(!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))return json(415,{error:"Format permintaan tidak didukung."});
 const parsed=await readJsonBody(request,16384);
 if(!parsed.ok||!parsed.value||typeof parsed.value!=="object"||Array.isArray(parsed.value))return json(parsed.ok?400:parsed.reason==="too_large"?413:400,{error:"Data koreksi invoice tidak valid."});
 const body=parsed.value as Record<string,unknown>;
 const allowedKeys=["invoiceId","discountAmount","additionalCharges","adjustmentNote"];
 if(Object.keys(body).some(key=>!allowedKeys.includes(key))||typeof body.invoiceId!=="string"||!uuid.test(body.invoiceId)||!isAmount(body.discountAmount)||!isAmount(body.additionalCharges)||typeof body.adjustmentNote!=="string"||body.adjustmentNote.length>500)return json(400,{error:"Hanya diskon, biaya tambahan, dan catatan koreksi yang dapat diubah."});
 try{
  await requireAdmin();
  const session=await createSupabaseServerClient();
  const {data,error}=await session.rpc("update_draft_invoice",{p_invoice_id:body.invoiceId,p_discount_amount:body.discountAmount,p_additional_charges:body.additionalCharges,p_adjustment_note:body.adjustmentNote,p_meeting_ids:null,p_manual_total:null});
  if(error){
   if(error.code==="42501")return json(403,{error:"Akses Admin diperlukan."});
   if(error.code==="P0002")return json(404,{error:"Invoice tidak ditemukan."});
   if(error.code==="55000")return json(409,{error:"Invoice sudah diterbitkan atau tidak lagi berstatus Draft. Tidak ada perubahan yang disimpan."});
   if(error.code==="22023"||error.code==="22003")return json(400,{error:"Koreksi ditolak. Periksa nominal dan total hasil perhitungan."});
   return json(503,{error:"Invoice belum dapat diperbarui."});
  }
  return json(200,{success:true,result:data});
 }catch(error){
  if(error instanceof AuthorizationError)return json(error.status,{error:"Akses Admin diperlukan."});
  return json(503,{error:"Layanan invoice sementara tidak tersedia."});
 }
}
