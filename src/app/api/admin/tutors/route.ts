import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { encryptTutorPassword } from "@/lib/security/tutor-password-envelope";
import { loadMpinKeyring } from "@/lib/security/mpin-envelope";

export const runtime="nodejs";
export const dynamic="force-dynamic";
const json=(status:number,body:Record<string,unknown>)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store, max-age=0",Pragma:"no-cache"}});
export async function PATCH(request:Request){
 if(!isSameOriginRequest(request)) return json(403,{error:"Permintaan lintas situs ditolak."});
 try{
  await requireAdmin();
  const parsed=await readJsonBody(request,2048);
  if(!parsed.ok || !parsed.value || typeof parsed.value!=="object") return json(400,{error:"Data Tutor tidak valid."});
  const body=parsed.value as Record<string,unknown>;
  const tutorId=typeof body.tutorId==="string"?body.tutorId:"";
  const fullName=typeof body.fullName==="string"?body.fullName.trim():"";
  const whatsapp=typeof body.whatsapp==="string"?body.whatsapp.trim():"";
  if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(tutorId) || !fullName || fullName.length>120 || (whatsapp && !/^[0-9+()\\s.-]{8,24}$/.test(whatsapp))) return json(400,{error:"Nama atau nomor WhatsApp tidak valid."});
  const admin=createSupabaseAdminClient();
  const {data,error}=await admin.from("profiles").update({full_name:fullName,whatsapp:whatsapp||null}).eq("id",tutorId).eq("role","teacher").select("id").maybeSingle();
  if(error) return json(503,{error:"Data Tutor belum dapat diperbarui. Coba lagi."});
  if(!data) return json(404,{error:"Akun Tutor tidak ditemukan."});
  return json(200,{success:true});
 }catch(error){
  if(error instanceof AuthorizationError) return json(error.status,{error:"Akses Admin diperlukan."});
  return json(503,{error:"Data Tutor belum dapat diperbarui. Coba lagi."});
 }
}

export async function POST(request:Request){
 if(!isSameOriginRequest(request)) return json(403,{error:"Permintaan lintas situs ditolak."});
 try{
  const {user}=await requireAdmin();
  if(process.env.TUTOR_PASSWORD_V1_ENABLED!=="true") return json(503,{error:"Penyimpanan password Tutor terenkripsi belum diaktifkan setelah migrasi dan keyring siap."});
  const parsed=await readJsonBody(request,4096);
  if(!parsed.ok || !parsed.value || typeof parsed.value!=="object") return json(400,{error:"Data Tutor tidak valid."});
  const body=parsed.value as Record<string,unknown>;
  const fullName=typeof body.fullName==="string"?body.fullName.trim():"";
  const email=typeof body.email==="string"?body.email.trim().toLowerCase():"";
  const whatsapp=typeof body.whatsapp==="string"?body.whatsapp.trim():"";
  const password=typeof body.password==="string"?body.password:"";
  if(!fullName || fullName.length>120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length<12 || password.length>128 || (whatsapp && !/^[0-9+()\s.-]{8,24}$/.test(whatsapp))) return json(400,{error:"Nama, email, WhatsApp, atau password tidak valid. Password minimal 12 karakter."});
  const keyring=loadMpinKeyring();
  const admin=createSupabaseAdminClient();
  const {data:created,error:createError}=await admin.auth.admin.createUser({email,password,email_confirm:true,user_metadata:{full_name:fullName,role:"teacher"}});
  if(createError || !created.user){
    const duplicate=(createError as {status?:number}|null)?.status===422||/already|exists|registered/i.test(createError?.message??"");
    return json(duplicate?409:503,{error:duplicate?"Akun Tutor tidak dapat dibuat. Pastikan email belum digunakan.":"Akun Tutor sementara tidak dapat dibuat. Silakan coba lagi."});
  }
  const tutorId=created.user.id;
  const {error:profileError}=await admin.from("profiles").insert({id:tutorId,full_name:fullName,email,whatsapp:whatsapp||null,role:"teacher"});
  if(profileError){await admin.auth.admin.deleteUser(tutorId);return json(503,{error:"Profil Tutor gagal dibuat; akun Auth dibatalkan."});}
  const envelope=encryptTutorPassword({tutorId,password,keyring});
  const {data:stored,error:storeError}=await admin.rpc("admin_update_tutor_password_v1",{p_tutor_id:tutorId,p_actor_id:user.id,p_envelope:envelope});
  if(storeError || stored!==true){await admin.from("profiles").delete().eq("id",tutorId);await admin.auth.admin.deleteUser(tutorId);return json(503,{error:"Password terenkripsi gagal disimpan; akun Tutor dibatalkan."});}
  return json(201,{success:true,tutorId});
 }catch(error){
  if(error instanceof AuthorizationError) return json(error.status,{error:"Akses Admin diperlukan."});
  return json(503,{error:"Akun Tutor belum dapat dibuat. Periksa konfigurasi keamanan dan coba lagi."});
 }
}
