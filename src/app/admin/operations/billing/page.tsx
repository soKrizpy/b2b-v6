import Link from "next/link";
import {redirect} from "next/navigation";
import {AuthorizationError,requireAdmin} from "@/lib/auth/require-admin";
import {getBillingWorkspace} from "@/lib/admin/billing-workspace";
import DraftInvoiceGenerator from "./draft-generator";
import InvoiceActions from "./invoice-actions";
import InvoiceEdit from "./invoice-edit";
export const dynamic="force-dynamic";
const money=(amount:number)=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(amount);
const statusLabel=(status:string|null)=>status==="draft"?"Draft":status==="sent"?"Terkirim":status==="paid"?"Lunas":"Status perlu diperiksa";
const reviewLabel=(value:string)=>value==="paid_without_records"?"Lunas tanpa catatan pembayaran":value==="paid_under_recorded"?"Total pembayaran tercatat di bawah nilai invoice":value==="fully_recorded_unpaid"?"Pembayaran tercatat, status belum Lunas":value==="overpaid"?"Pembayaran melebihi tagihan":"";
export default async function AdminBillingPage(){
 try{await requireAdmin();}catch(error){if(error instanceof AuthorizationError)redirect("/admin/login");throw error;}
 const {invoices,summary}=await getBillingWorkspace();
 return <main className="page admin-operations">
  <header className="admin-operations-header"><div><p className="mpin-eyebrow">BITS2BYTES · OPERATIONS</p><h1>Invoice &amp; Pembayaran</h1><p>Riwayat tagihan dan pembayaran manual. Data historis tidak dikoreksi otomatis.</p></div><div className="admin-operations-actions"><Link className="mpin-button" href="/admin/operations/billing/tariffs">Atur Tarif Siswa</Link><Link className="mpin-button mpin-button-secondary" href="/admin/operations">Kembali ke Operasional</Link></div></header>
  <DraftInvoiceGenerator/>
  <section className="admin-operations-metrics" aria-label="Ringkasan tagihan">
   {[["Total invoice",summary.total],["Draft",summary.draft],["Terkirim",summary.sent],["Lunas",summary.paid],["Catatan pembayaran",summary.payments],["Perlu rekonsiliasi",summary.needsReview]].map(([label,value])=><article className="admin-operations-metric" key={String(label)}><span>{label}</span><strong>{Number(value).toLocaleString("id-ID")}</strong></article>)}
  </section>
  {invoices.length===0?<section className="admin-operations-empty">Belum ada invoice.</section>:<section className="admin-billing-list" aria-label="Daftar invoice">
   {invoices.map(invoice=><article className="admin-meeting-card" key={invoice.id}>
    <div className="admin-meeting-card-header"><div><p className="mpin-eyebrow">INVOICE · {invoice.id.slice(0,8).toUpperCase()}</p><h2>{invoice.studentName}</h2><p>Periode {invoice.monthYear} · Dibuat {new Date(invoice.createdAt).toLocaleDateString("id-ID")}{invoice.createdByName?" oleh "+invoice.createdByName:""}</p></div><span className="admin-operations-live">{statusLabel(invoice.status)}</span></div>
    <div className="admin-billing-totals"><div><span>Total tagihan</span><strong>{money(invoice.totalAmount)}</strong></div><div><span>Catatan pembayaran</span><strong>{money(invoice.recordedPaymentAmount)}</strong></div><div><span>Sesi dihadiri / total sesi</span><strong>{invoice.attendedMeetings} / {invoice.totalMeetings}</strong></div></div>
    {invoice.reconciliation!=="none"?<p className="mpin-warning" role="status">Perlu pemeriksaan manual: {reviewLabel(invoice.reconciliation)}. Tidak ada perubahan otomatis.</p>:null}
    {invoice.issuedAt?<p className="admin-operations-note">Diterbitkan {new Date(invoice.issuedAt).toLocaleString("id-ID")} oleh {invoice.issuedByName??"Akun Admin tidak diketahui"}</p>:null}
    {invoice.updatedByName?<p className="admin-operations-note">Perubahan terakhir oleh {invoice.updatedByName}{invoice.paidAt?" · Lunas "+new Date(invoice.paidAt).toLocaleDateString("id-ID"):""}</p>:null}
    <details className="admin-billing-details"><summary>Rincian {invoice.itemCount} sesi · {invoice.paymentCount} pembayaran</summary>
     {invoice.items.length?<ul>{invoice.items.map((item,index)=><li key={item.meetingId??index}><span>{item.description||"Sesi belajar"}{item.sessionDate?" · "+new Date(item.sessionDate).toLocaleDateString("id-ID"):""}</span><strong>{money(item.amount)}</strong></li>)}</ul>:<p>Belum ada rincian sesi pada invoice ini.</p>}
     {invoice.paymentCount?<ul><li><span>{invoice.paymentCount} catatan pembayaran{invoice.latestPaymentAt?" · Terakhir "+new Date(invoice.latestPaymentAt).toLocaleDateString("id-ID"):""}</span><strong>{money(invoice.recordedPaymentAmount)}</strong></li></ul>:<p>Belum ada catatan pembayaran.</p>}
     {invoice.discountAmount||invoice.additionalCharges?<p>Diskon {money(invoice.discountAmount)} · Biaya tambahan {money(invoice.additionalCharges)}{invoice.adjustmentNote?" · "+invoice.adjustmentNote:""}</p>:null}
    </details>
    {invoice.status==="draft"?<InvoiceEdit invoiceId={invoice.id} totalAmount={invoice.totalAmount} billableSessionCount={invoice.items.length} discountAmount={invoice.discountAmount} additionalCharges={invoice.additionalCharges} adjustmentNote={invoice.adjustmentNote}/>:null}
    <div className="admin-operations-actions" style={{ marginTop: 12 }}><Link className="mpin-button mpin-button-secondary" href={`/admin/operations/reports?period=${invoice.monthYear}`}>Buka Laporan Progres Bulanan</Link></div>
    <InvoiceActions invoiceId={invoice.id} status={invoice.status} reportPublished={invoice.reportPublished}/>
   </article>)}
  </section>}
  <aside className="admin-operations-note"><strong>Integritas data</strong><p>Invoice historis berstatus Lunas tanpa catatan pembayaran tetap ditandai untuk rekonsiliasi. Jangan membuat catatan pembayaran pengganti secara otomatis.</p></aside>
 </main>;
}
