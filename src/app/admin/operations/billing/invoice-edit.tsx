"use client";

import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import {useState} from "react";
import {useRouter} from "next/navigation";
type Props={invoiceId:string;totalAmount:number;billableSessionCount:number;discountAmount:number;additionalCharges:number;adjustmentNote:string};
const maxAmount=2147483647;
const money=(value:number)=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
const validAmount=(value:string)=>/^\d{1,10}$/.test(value)&&Number.isSafeInteger(Number(value))&&Number(value)>=0&&Number(value)<=maxAmount;
export default function InvoiceEdit({invoiceId,totalAmount,billableSessionCount,discountAmount,additionalCharges,adjustmentNote}:Props){
 const router=useRouter();const [open,setOpen]=useState(false);
 const [discount,setDiscount]=useState(String(discountAmount));const [charges,setCharges]=useState(String(additionalCharges));const [note,setNote]=useState(adjustmentNote);
 const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [message,setMessage]=useState("");
 async function save(){
  setError("");setMessage("");
  if(!validAmount(discount)||!validAmount(charges)){setError("Nominal harus berupa bilangan rupiah bulat yang tidak negatif.");return;}
  if(note.length>500){setError("Catatan maksimal 500 karakter.");return;}
  setBusy(true);
  try{
   const response=await fetchWithAdminSessionRecovery("/api/admin/operations/billing/edit",{method:"POST",cache:"no-store",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({invoiceId,discountAmount:Number(discount),additionalCharges:Number(charges),adjustmentNote:note})});
   const payload=await response.json() as {success?:boolean;error?:string};
   if(!response.ok||!payload.success){setError(payload.error||"Invoice Draf belum dapat diperbarui.");return;}
   setMessage("Invoice Draf berhasil diperbarui. Rincian sesi dan total dihitung ulang oleh server.");setOpen(false);router.refresh();
  }catch{setError("Invoice belum dapat diperbarui. Periksa koneksi lalu coba lagi.");}
  finally{setBusy(false);}
 }
 return <section className="admin-invoice-edit" style={{marginTop:12}}>
  <button type="button" className="mpin-button mpin-button-secondary" aria-expanded={open} onClick={()=>setOpen(value=>!value)}>{open?"Tutup Edit":"Edit Invoice"}</button>
  {open?<div className="admin-tariff-form" style={{marginTop:12}}>
   <p>Hanya invoice berstatus Draf yang dapat dikoreksi. Admin hanya dapat mengubah diskon, biaya tambahan, dan catatan. Seluruh sesi selesai dengan kehadiran Hadir/Terlambat pada periode invoice akan dihitung ulang otomatis menggunakan tarif snapshot invoice.</p>
   <p><strong>Rincian saat ini:</strong> {billableSessionCount} sesi · <strong>Total saat ini:</strong> {money(totalAmount)}</p>
   <label htmlFor={"invoice-discount-"+invoiceId}>Diskon (Rp)</label>
   <input id={"invoice-discount-"+invoiceId} type="number" min="0" max={maxAmount} step="1" value={discount} onChange={event=>setDiscount(event.target.value)} />
   <label htmlFor={"invoice-charges-"+invoiceId}>Biaya tambahan (Rp)</label>
   <input id={"invoice-charges-"+invoiceId} type="number" min="0" max={maxAmount} step="1" value={charges} onChange={event=>setCharges(event.target.value)} />
   <label htmlFor={"invoice-note-"+invoiceId}>Catatan koreksi (opsional)</label>
   <textarea id={"invoice-note-"+invoiceId} rows={3} maxLength={500} value={note} onChange={event=>setNote(event.target.value)} />
   <p className="admin-operations-note">Sesi tidak dapat dipilih atau dihapus manual. Total akhir dihitung ulang secara atomik oleh database. Invoice Terkirim/Lunas tidak dapat diedit.</p>
   <button type="button" className="mpin-button" disabled={busy||!validAmount(discount)||!validAmount(charges)} onClick={()=>void save()}>{busy?"Menyimpan...":"Simpan Koreksi"}</button>
  </div>:null}
  {error?<p className="mpin-error" role="alert">{error}</p>:null}{message?<p className="mpin-message" role="status">{message}</p>:null}
 </section>;
}