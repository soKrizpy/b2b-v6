"use client";

import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatJakartaDateTime } from "@/lib/date-format";
type Status="hadir"|"telat"|"absen";
type Student={id:string;meetingStudentId:number;name:string;attendanceStatus:string;attendanceRecordedAt:string|null};
const options:{value:Status;label:string}[]=[{value:"hadir",label:"Hadir"},{value:"telat",label:"Terlambat"},{value:"absen",label:"Absen"}];
function label(status:string,at:string|null){if(!at)return "Belum dicatat";if(status==="hadir")return "Hadir";if(status==="telat")return "Terlambat";if(status==="absen")return "Absen";return "Status tidak dikenal";}
export default function AttendanceManager({meetingId,meetingStatus,students}:{meetingId:number;meetingStatus:string|null;students:Student[]}){
 const router=useRouter();const [drafts,setDrafts]=useState<Record<number,Status|"">>({});const [busyId,setBusyId]=useState<number|null>(null);const [error,setError]=useState("");const [notice,setNotice]=useState("");const canEdit=meetingStatus==="scheduled";
 async function save(student:Student,status:Status){
  setBusyId(student.meetingStudentId);setError("");setNotice("");
  try{
   const response=await fetchWithAdminSessionRecovery("/api/admin/operations/meetings/attendance",{method:"POST",cache:"no-store",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({meetingStudentId:student.meetingStudentId,attendanceStatus:status})});
   const result=await response.json() as {success?:boolean;error?:string};
   if(!response.ok||!result.success){setError(result.error||"Presensi belum dapat disimpan.");return;}
   setNotice("Presensi tersimpan.");router.refresh();
  }catch{setError("Presensi belum dapat disimpan. Periksa koneksi lalu coba lagi.");}
  finally{setBusyId(null);}
 }
 return <>
  <ul>{students.map(student=>{
   const selected=drafts[student.meetingStudentId]??(student.attendanceRecordedAt&&options.some(x=>x.value===student.attendanceStatus)?student.attendanceStatus as Status:"");
   const current=student.attendanceRecordedAt?student.attendanceStatus:"";const dirty=selected!==""&&selected!==current;const busy=busyId===student.meetingStudentId;
   return <li key={student.meetingStudentId} className="admin-attendance-row">
    <div className="admin-attendance-person"><span>{student.name}</span><small className={student.attendanceRecordedAt?"is-recorded":"is-unrecorded"}>{label(student.attendanceStatus,student.attendanceRecordedAt)}{student.attendanceRecordedAt?" · "+formatJakartaDateTime(student.attendanceRecordedAt,{dateStyle:"short",timeStyle:"short"}):""}</small></div>
    <div className="admin-attendance-controls">
     <label className="sr-only" htmlFor={`attendance-${meetingId}-${student.meetingStudentId}`}>Status presensi {student.name}</label>
     <select id={`attendance-${meetingId}-${student.meetingStudentId}`} value={selected} disabled={!canEdit||busy} onChange={e=>setDrafts(prev=>({...prev,[student.meetingStudentId]:e.target.value as Status|""}))}>
      <option value="">Pilih status...</option>{options.map(x=><option key={x.value} value={x.value}>{x.label}</option>)}
     </select>
     <button type="button" className="mpin-button mpin-button-secondary" disabled={!canEdit||!dirty||busy||busyId!==null} onClick={()=>{if(selected)void save(student,selected as Status);}}>{busy?"Menyimpan...":"Simpan"}</button>
    </div>
   </li>;
  })}</ul>
  {error?<p className="mpin-error" role="alert">{error}</p>:null}{notice?<p className="mpin-message" role="status">{notice}</p>:null}
  {!canEdit?<p className="mpin-warning">Presensi terkunci karena sesi bukan berstatus Terjadwal.</p>:null}
 </>;
}
