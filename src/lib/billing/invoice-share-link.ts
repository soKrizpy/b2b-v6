import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { hashInvoiceShareToken } from "@/lib/billing/invoice-share-token";
export async function isInvoiceShareTokenActive(invoiceId:string,token:string):Promise<boolean>{
 const admin=createSupabaseAdminClient();
 const {data,error}=await admin.from("invoice_share_links").select("invoice_id")
  .eq("invoice_id",invoiceId).eq("token_hash",hashInvoiceShareToken(token))
  .gt("expires_at",new Date().toISOString()).maybeSingle();
 return !error&&Boolean(data);
}
