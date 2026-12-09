import {NextResponse} from "next/server";
import {AuthorizationError,requireAdmin} from "@/lib/auth/require-admin";
import {createSupabaseServerClient} from "@/lib/supabase/server";
import {isSameOriginRequest} from "@/lib/security/request-origin";
import {readJsonBody} from "@/lib/security/read-json-body";
import {createInvoiceShareToken,hashInvoiceShareToken} from "@/lib/billing/invoice-share-token";
export const runtime="nodejs";export const dynamic="force-dynamic";
const json=(status:number,body:Record<string,unknown>)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store, max-age=0",Pragma:"no-cache"}});
export async function POST(request:Request){
 if(!isSameOriginRequest(request))return json(403,{error:"Permintaan lintas situs ditolak."});
 if(!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))return json(415,{error:"Format permintaan tidak didukung."});
 const parsed=await readJsonBody(request,1024);if(!parsed.ok||!parsed.value||typeof parsed.value!=="object"||Array.isArray(parsed.value))return json(400,{error:"Invoice tidak valid."});
 const invoiceId=(parsed.value as Record<string,unknown>).invoiceId;
 if(typeof invoiceId!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(invoiceId))return json(400,{error:"Invoice tidak valid."});
 try{
  await requireAdmin();const issuedAt=Date.now();const token=createInvoiceShareToken(invoiceId,issuedAt);
  const expiresAt=new Date((Math.floor(issuedAt/1000)+30*24*60*60)*1000).toISOString();
  const session=await createSupabaseServerClient();
  const {error}=await session.rpc("admin_issue_invoice_share_link",{p_invoice_id:invoiceId,p_token_hash:hashInvoiceShareToken(token),p_expires_at:expiresAt});
  if(error){if(error.code==="42501")return json(403,{error:"Akses Admin diperlukan."});if(error.code==="P0002")return json(404,{error:"Invoice tidak ditemukan."});if(error.code==="55000")return json(409,{error:"Progress Report bulan ini harus dipublikasikan dan invoice harus siap dibagikan."});return json(503,{error:"Link invoice belum dapat dibuat."});}
  return json(200,{success:true,url:new URL(`/share/monthly/${token}`,request.url).toString()});
 }catch(error){if(error instanceof AuthorizationError)return json(error.status,{error:"Akses Admin diperlukan."});return json(503,{error:"Layanan link invoice sementara tidak tersedia."});}
}
