"use client";

import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import {useState} from "react";
import {useRouter} from "next/navigation";
import { formatJakartaDateTime } from "@/lib/date-format";
type Props={meetingId:number;meetingStatus:string|null;studentCount:number;finalizedAt:string|null;finalizedByName:string|null;finalizationNote:string;cancelledAt:string|null;cancelledByName:string|null;cancellationReason:string|null};
type Target="selesai"|"terlewat"|"cancelled";
export default function MeetingLifecycleManager(props:Props){
 const router=useRouter();const [reason,setReason]=useState("");const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [notice,setNotice]=useState("");
 const canChange=props.meetingStatus==="scheduled";const canComplete=canChange&&props.studentCount>0;
 async function transition(target:Target){
  setError("");setNotice("");
  if(target!=="selesai"&&reason.trim().length<5){setError("Alasan minimal 5 karakter untuk status Terlewat atau Dibatalkan.");return;}
  const label=target==="selesai"?"menyelesaikan":target==="terlewat"?"menandai sesi terlewat":"membatalkan";
  if(!window.confirm("Yakin ingin "+label+" sesi #"+props.meetingId+"? Status final tidak dapat dibuka kembali."))return;
  setBusy(true);
  try{
   const response=await fetchWithAdminSessionRecovery("/api/admin/operations/meetings/lifecycle",{method:"POST",cache:"no-store",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({meetingId:props.meetingId,targetStatus:target,reason:reason.trim()})});
   const result=await response.json() as {success?:boolean;error?:string};
   if(!response.ok||!result.success){setError(result.error||"Status sesi belum dapat diperbarui.");return;}
   setNotice("Status sesi berhasil diperbarui.");setReason("");router.refresh();
  }catch{setError("Status sesi belum dapat diperbarui. Periksa koneksi lalu coba lagi.");}
  finally{setBusy(false);}
 }
 return <section className="admin-meeting-lifecycle" style={{marginTop:14}}>
  {props.finalizedAt?<p className="admin-operations-note">Difinalisasi {formatJakartaDateTime(props.finalizedAt)} oleh {props.finalizedByName??"Admin tidak diketahui"}{props.finalizationNote?" · "+props.finalizationNote:""}</p>:null}
  {props.cancelledAt?<p className="admin-operations-note">Dibatalkan {formatJakartaDateTime(props.cancelledAt)} oleh {props.cancelledByName??"Admin tidak diketahui"} · Alasan: {props.cancellationReason||"Tidak tercatat"}</p>:null}
  {canChange?<div className="admin-tariff-form">
   <label htmlFor={"meeting-reason-"+props.meetingId}>Alasan / catatan finalisasi (wajib untuk Terlewat dan Dibatalkan)</label>
   <textarea className="admin-meeting-finalization-reason" id={"meeting-reason-"+props.meetingId} rows={3} maxLength={500} value={reason} onChange={event=>setReason(event.target.value)} placeholder="Contoh: Tutor berhalangan dan sesi tidak terlaksana." disabled={busy}/>
   <div className="admin-operations-actions">
    <button type="button" className="mpin-button" disabled={busy||!canComplete} onClick={()=>void transition("selesai")}>{busy?"Memproses...":"Tandai Selesai"}</button>
    <button type="button" className="mpin-button mpin-button-secondary" disabled={busy||reason.trim().length<5} onClick={()=>void transition("terlewat")}>Tandai Terlewat</button>
    <button type="button" className="mpin-button mpin-button-secondary" disabled={busy||reason.trim().length<5} onClick={()=>void transition("cancelled")}>Batalkan Sesi</button>
   </div>
   {props.studentCount===0?<p className="mpin-warning">Tautkan minimal satu siswa sebelum sesi dapat diselesaikan.</p>:null}
   <p className="admin-operations-note">Selesai mensyaratkan presensi eksplisit seluruh siswa. Terlewat dan pembatalan memerlukan alasan. Semua status final terkunci; sesi pengganti dibuat sebagai sesi baru.</p>
  </div>:null}
  {error?<p className="mpin-error" role="alert">{error}</p>:null}{notice?<p className="mpin-message" role="status">{notice}</p>:null}
 </section>;
}
