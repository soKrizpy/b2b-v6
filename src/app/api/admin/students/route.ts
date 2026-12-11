import { randomBytes, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { encryptStudentMpin, loadMpinKeyring } from "@/lib/security/mpin-envelope";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const json=(status:number,body:Record<string,unknown>)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store, max-age=0",Pragma:"no-cache"}});
export async function POST(request:Request){
  if(!isSameOriginRequest(request)) return json(403,{error:"Permintaan lintas situs ditolak."});
  try{
    const {user}=await requireAdmin();
    if(process.env.MPIN_V5_ADMIN_ENABLED!=="true" || process.env.MPIN_V5_LOGIN_ENABLED!=="true") return json(503,{error:"Pembuatan akun Siswa aman belum aktif. Aktifkan MPIN v5 setelah migrasi dan keyring siap."});
    const parsed=await readJsonBody(request,4096);
    if(!parsed.ok || !parsed.value || typeof parsed.value!=="object") return json(400,{error:"Data Siswa tidak valid."});
    const body=parsed.value as Record<string,unknown>;
    const fullName=typeof body.fullName==="string"?body.fullName.trim():"";
    const grade=typeof body.grade==="string"?body.grade.trim():"";
    const whatsapp=typeof body.whatsapp==="string"?body.whatsapp.trim():"";
    const mpin=typeof body.mpin==="string"?body.mpin:"";
    if(!fullName || fullName.length>120 || grade.length>80 || !/^[0-9+()\s.-]{10,24}$/.test(whatsapp) || !/^\d{6}$/.test(mpin)) return json(400,{error:"Nama, kelas, WhatsApp, atau MPIN tidak valid."});
    const keyring=loadMpinKeyring();
    const admin=createSupabaseAdminClient();
    const emailAlias=randomUUID();
    const email=`student-${emailAlias}@accounts.bits2bytes.invalid`;
    const temporaryPassword=randomBytes(32).toString("base64url");
    const {data:created,error:createError}=await admin.auth.admin.createUser({email,password:temporaryPassword,email_confirm:true,user_metadata:{full_name:fullName,role:"student"}});
    if(createError || !created.user) return json(503,{error:"Akun Auth Siswa belum dapat dibuat."});
    const studentId=created.user.id;
    const {error:profileError}=await admin.from("profiles").insert({id:studentId,full_name:fullName,role:"student"});
    if(profileError){await admin.auth.admin.deleteUser(studentId);return json(503,{error:"Profil Siswa gagal dibuat; akun Auth dibatalkan."});}
    const {error:studentError}=await admin.from("students").insert({id:studentId,full_name:fullName,grade:grade||null,whatsapp,email_or_phone:whatsapp});
    if(studentError){await admin.from("profiles").delete().eq("id",studentId);await admin.auth.admin.deleteUser(studentId);return json(503,{error:"Data Siswa gagal dibuat; akun dibatalkan."});}
    const envelope=encryptStudentMpin({studentId,mpin,keyring});
    const {data:stored,error:storeError}=await admin.rpc("admin_update_student_mpin_v5",{p_student_id:studentId,p_actor_id:user.id,p_envelope:envelope});
    if(storeError || stored!==true){await admin.from("students").delete().eq("id",studentId);await admin.from("profiles").delete().eq("id",studentId);await admin.auth.admin.deleteUser(studentId);return json(503,{error:"MPIN terenkripsi belum dapat disimpan; akun Siswa dibatalkan."});}
    return json(201,{success:true,studentId});
  }catch(error){
    if(error instanceof AuthorizationError) return json(error.status,{error:"Akses Admin diperlukan."});
    return json(503,{error:"Akun Siswa belum dapat dibuat. Periksa konfigurasi keamanan dan coba lagi."});
  }
}
