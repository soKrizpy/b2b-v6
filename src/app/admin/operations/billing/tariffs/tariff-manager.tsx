"use client";

import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatJakartaDateTime } from "@/lib/date-format";

type Row={studentId:string;studentName:string;amountPerSession:number|null;updatedAt:string|null};
const money=(value:number)=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
export default function TariffManager({rows}:{rows:Row[]}) {
  const router=useRouter();
  const [values,setValues]=useState<Record<string,string>>(()=>Object.fromEntries(rows.map(row=>[row.studentId,row.amountPerSession===null?"":String(row.amountPerSession)])));
  const [busy,setBusy]=useState<string|null>(null);
  const [error,setError]=useState("");
  const [notice,setNotice]=useState("");
  async function save(studentId:string) {
    const raw=values[studentId]??"";
    const amount=Number(raw);
    if(!/^\d+$/.test(raw)||!Number.isSafeInteger(amount)||amount<=0||amount>1000000000){setError("Masukkan tarif per sesi berupa angka bulat lebih dari 0.");return;}
    setBusy(studentId);setError("");setNotice("");
    try {
      const response=await fetchWithAdminSessionRecovery("/api/admin/operations/billing/tariffs",{method:"PUT",cache:"no-store",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({studentId,amountPerSession:amount})});
      const result=await response.json() as {success?:boolean;error?:string};
      if(!response.ok||!result.success){setError(result.error||"Tarif belum dapat disimpan.");return;}
      setNotice("Tarif "+rows.find(row=>row.studentId===studentId)?.studentName+" berhasil disimpan.");
      router.refresh();
    } catch {setError("Tarif belum dapat disimpan. Periksa koneksi lalu coba lagi.");}
    finally {setBusy(null);}
  }
  return <section className="admin-billing-list" aria-label="Tarif per siswa">
    {rows.map(row=><article className="admin-meeting-card" key={row.studentId}>
      <div className="admin-meeting-card-header"><div><h2>{row.studentName}</h2><p>{row.amountPerSession===null?"Tarif belum diatur":"Tarif aktif: "+money(row.amountPerSession)}</p></div><span className="admin-operations-live">{row.amountPerSession===null?"Belum diatur":"IDR / sesi"}</span></div>
      <div className="admin-tariff-form">
        <label htmlFor={"tariff-"+row.studentId}>Tarif per sesi (IDR)</label>
        <input id={"tariff-"+row.studentId} inputMode="numeric" type="number" min="1" max="1000000000" step="1" value={values[row.studentId]??""} onChange={event=>setValues(current=>({...current,[row.studentId]:event.target.value}))} />
        <button type="button" className="mpin-button" disabled={busy!==null} onClick={()=>void save(row.studentId)}>{busy===row.studentId?"Menyimpan...":"Simpan tarif"}</button>
      </div>
      {row.updatedAt?<p className="mpin-warning">Terakhir diperbarui {formatJakartaDateTime(row.updatedAt)}</p>:null}
    </article>)}
    {!rows.length?<p className="admin-operations-empty">Belum ada siswa aktif pada daftar profil.</p>:null}
    {error?<p className="mpin-error" role="alert">{error}</p>:null}
    {notice?<p className="mpin-message" role="status">{notice}</p>:null}
  </section>;
}
