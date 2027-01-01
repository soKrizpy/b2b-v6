import Link from "next/link";
import {redirect} from "next/navigation";
import {AuthorizationError,requireAdmin} from "@/lib/auth/require-admin";
import {listAdminMeetings} from "@/lib/admin/meeting-list";
import AttendanceManager from "./attendance-manager";
import MeetingLifecycleManager from "./lifecycle-manager";
export const dynamic="force-dynamic";
type SearchParams=Promise<{page?:string;status?:string;q?:string;from?:string;to?:string}>;
function meetingStatus(s:string|null){if(s==="scheduled")return "Terjadwal";if(s==="selesai")return "Selesai";if(s==="terlewat")return "Terlewat";if(s==="cancelled")return "Dibatalkan";return "Status perlu diperiksa";}
function pageUrl(page:number,f:{status:string;q:string;from:string;to:string}){const p=new URLSearchParams();p.set("page",String(page));if(f.status)p.set("status",f.status);if(f.q)p.set("q",f.q);if(f.from)p.set("from",f.from);if(f.to)p.set("to",f.to);return `/admin/operations/meetings?${p.toString()}`;}
export default async function AdminMeetingsPage({searchParams}:{searchParams:SearchParams}){
 try{await requireAdmin();}catch(error){if(error instanceof AuthorizationError)redirect("/admin/login");throw error;}
 const params=await searchParams,filters={status:params.status??"",q:(params.q??"").slice(0,60),from:params.from??"",to:params.to??""};
 const result=await listAdminMeetings({page:Number(params.page??"1"),status:filters.status,search:filters.q,from:filters.from,to:filters.to});
 const pages=Math.max(1,Math.ceil(result.total/result.pageSize));
 return <main className="page admin-operations">
 <header className="admin-operations-header"><div><p className="mpin-eyebrow">BITS2BYTES · OPERATIONS</p><h1>Kelas &amp; Presensi</h1><p>Menampilkan {result.meetings.length?(result.page-1)*result.pageSize+1:0}–{Math.min(result.page*result.pageSize,result.total)} dari {result.total} sesi.</p><p className="admin-operations-note">Sesi yang diarsipkan tidak termasuk dalam jumlah ini.</p></div><div className="admin-operations-actions"><Link className="mpin-button mpin-button-secondary" href="/admin/operations">Kembali ke Operasional</Link></div></header>
 <form method="get" className="admin-meeting-card admin-meeting-filters">
 <label>Cari judul / ID<input name="q" defaultValue={filters.q} maxLength={60} placeholder="Kata kunci atau ID"/></label>
 <label>Status<select name="status" defaultValue={filters.status}><option value="">Semua status</option><option value="scheduled">Terjadwal</option><option value="selesai">Selesai</option><option value="terlewat">Terlewat</option><option value="cancelled">Dibatalkan</option></select></label>
 <label>Dari tanggal<input type="date" name="from" defaultValue={filters.from}/></label><label>Sampai tanggal<input type="date" name="to" defaultValue={filters.to}/></label>
 <div className="admin-meeting-filter-actions"><button className="mpin-button" type="submit">Terapkan</button><Link className="mpin-button mpin-button-secondary" href="/admin/operations/meetings">Atur Ulang</Link></div></form>
 {result.meetings.length===0?<section className="admin-operations-empty">Tidak ada sesi yang cocok dengan filter.</section>:<section className="admin-meeting-list" aria-label="Daftar sesi">{result.meetings.map(m=><article className="admin-meeting-card" key={m.id}>
 <div className="admin-meeting-card-header"><div><p className="mpin-eyebrow">MEETING #{m.id} · V{m.version}</p><h2>{m.title}</h2><p>{new Date(m.meetingDate).toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short"})} · {m.durationMinutes} menit</p></div><span className="admin-operations-live">{meetingStatus(m.completionStatus)}</span></div>
 <p className="admin-meeting-tutor">Tutor: <strong>{m.tutorName}</strong></p><div className="admin-meeting-students"><strong>Presensi siswa ({m.students.length})</strong>{m.students.length===0?<p>Belum ada siswa yang ditautkan ke sesi ini.</p>:<AttendanceManager meetingId={m.id} meetingStatus={m.completionStatus} students={m.students}/>}</div>
 <MeetingLifecycleManager meetingId={m.id} meetingStatus={m.completionStatus} studentCount={m.students.length} finalizedAt={m.finalizedAt} finalizedByName={m.finalizedByName} finalizationNote={m.finalizationNote} cancelledAt={m.cancelledAt} cancelledByName={m.cancelledByName} cancellationReason={m.cancellationReason}/>
 </article>)}</section>}
 {result.total>0&&<nav aria-label="Navigasi halaman meeting" style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:18}}><Link aria-disabled={result.page<=1} className="mpin-button mpin-button-secondary" href={pageUrl(Math.max(1,result.page-1),filters)}>Sebelumnya</Link><span>Halaman {result.page} dari {pages}</span><Link aria-disabled={result.page>=pages} className="mpin-button mpin-button-secondary" href={pageUrl(Math.min(pages,result.page+1),filters)}>Berikutnya</Link></nav>}
 <p className="admin-operations-note">Presensi hanya dapat dicatat selama sesi Terjadwal. Sesi final tidak dapat diubah.</p></main>;
}
