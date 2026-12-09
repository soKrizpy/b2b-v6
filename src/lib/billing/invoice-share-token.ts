import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
export type InvoiceSharePayload = { v: 1; invoiceId: string; exp: number };
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function secret(){const value=process.env.INVOICE_SHARE_SECRET;if(!value||value.length<32)throw new Error("Invoice share signing secret is not configured.");return value;}
function signature(payload:string){return createHmac("sha256",secret()).update(payload).digest("base64url");}
export function createInvoiceShareToken(invoiceId:string,now=Date.now(),lifetimeSeconds=30*24*60*60){
 if(!UUID.test(invoiceId))throw new Error("Invalid invoice identifier.");
 const payload:InvoiceSharePayload={v:1,invoiceId,exp:Math.floor(now/1000)+lifetimeSeconds};
 const encoded=Buffer.from(JSON.stringify(payload)).toString("base64url");return encoded+"."+signature(encoded);
}
export function hashInvoiceShareToken(token:string){return createHash("sha256").update(token).digest("hex");}
export function verifyInvoiceShareToken(token:string,now=Date.now()):InvoiceSharePayload|null{
 if(token.length>2048)return null;const parts=token.split(".");
 if(parts.length!==2||!/^[A-Za-z0-9_-]+$/.test(parts[0])||!/^[A-Za-z0-9_-]+$/.test(parts[1]))return null;
 try{const expected=Buffer.from(signature(parts[0])),actual=Buffer.from(parts[1]);if(expected.length!==actual.length||!timingSafeEqual(expected,actual))return null;
 const parsed=JSON.parse(Buffer.from(parts[0],"base64url").toString("utf8")) as Partial<InvoiceSharePayload>;
 if(parsed.v!==1||typeof parsed.invoiceId!=="string"||!UUID.test(parsed.invoiceId)||typeof parsed.exp!=="number"||!Number.isSafeInteger(parsed.exp)||parsed.exp<=Math.floor(now/1000))return null;
 return {v:1,invoiceId:parsed.invoiceId,exp:parsed.exp};}catch{return null;}
}
