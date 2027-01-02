import Link from "next/link";
import {redirect} from "next/navigation";
import {AuthorizationError,requireAdmin} from "@/lib/auth/require-admin";
import {getBillingWorkspace} from "@/lib/admin/billing-workspace";
import DraftInvoiceGenerator from "./draft-generator";
import InvoiceActions from "./invoice-actions";
import InvoiceEdit from "./invoice-edit";
export const dynamic="force-dynamic";
type SearchParams=Promise<{page?:string;q?:string;status?:string}>;
const money=(amount:number)=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(amount);
const statusLabel=(status:string|null)=>status==="draft"?"Draf":status==="sent"?"Terkirim":status==="paid"?"Lunas":"Status perlu diperiksa";
const reviewLabel=(value:string)=>value==="paid_without_records"?"Lunas tanpa catatan pembayaran":value==="paid_under_recorded"?"Total pembayaran tercatat di bawah nilai invoice":value==="fully_recorded_unpaid"?"Pembayaran tercatat, status belum Lunas":value==="overpaid"?"Pembayaran melebihi tagihan":"";
function pageUrl(page:number,filters:{q:string;status:string}){const params=new URLSearchParams();params.set("page",String(page));if(filters.q)params.set("q",filters.q);if(filters.status)params.set("status",filters.status);return `/admin/operations/billing?${params.toString()}`;}
export default async function AdminBillingPage({searchParams}:{searchParams:SearchParams}){
 try{await requireAdmin();}catch(error){if(error instanceof AuthorizationError)redirect("/admin/login");throw error;}
 const params=await searchParams;
 const filters={q:(params.q??"").trim().slice(0,80),status:params.status??""};
 const {invoices,summary}=await getBillingWorkspace();
 const filtered=invoices.filter(invoice=>(!filters.status||invoice.status===filters.status)&&(!filters.q||[invoice.studentName,invoice.monthYear,invoice.id].some(value=>String(value??"").toLocaleLowerCase("id-ID").includes(filters.q.toLocaleLowerCase("id-ID")))));
 const pageSize=20,pages=Math.max(1,Math.ceil(filtered.length/pageSize));
 const requestedPage=Number(params.page??"1"),page=Number.isFinite(requestedPage)?Math.min(pages,Math.max(1,Math.floor(requestedPage))):1;
 const visible=filtered.slice((page-1)*pageSize,page*pageSize);
 return <main className="page admin-operations">
  <header className="admin-operations-header"><div><p className="mpin-eyebrow">BITS2BYTES · OPERATIONS</p><h1>Invoice &amp; Pembayaran</h1><p>Riwayat tagihan dan pembayaran manual. Data historis tidak dikoreksi otomatis.</p></div><div className="admin-operations-actions"><Link className="mpin-button" href="/admin/operations/billing/tariffs">Atur Tarif Siswa</Link><Link className="mpin-button mpin-button-secondary" href="/admin/operations">Kembali ke Operasional</Link></div></header>
  <DraftInvoiceGenerator/>
  <section className="admin-operations-metrics" aria-label="Ringkasan tagihan">
   {[[ "Total invoice",summary.total],["Total Draf",summary.draft],["Terkirim",summary.sent],["Lunas",summary.paid],["Catatan pembayaran",summary.payments],["Perlu rekonsiliasi",summary.needsReview]].map(([label,value])=><article className="admin-operations-metric" key={String(label)}><span>{label}</span><strong>{Number(value).toLocaleString("id-ID")}</strong></article>)}
  </section>
  <form method="get" className="admin-meeting-card admin-meeting-filters" aria-label="Filter invoice">
   <label>Cari siswa / periode / ID<input name="q" defaultValue={filters.q} maxLength={80} placeholder="Nama siswa, 2027-01, atau ID invoice"/></label>
   <label>Status<select name="status" defaultValue={filters.status}><option value="">Semua status</option><option value="draft">Draf</option><option value="sent">Terkirim</option><option value="paid">Lunas</option></select></label>
   <div className="admin-meeting-filter-actions"><button className="mpin-button" type="submit">Terapkan</button><Link className="mpin-button mpin-button-secondary" href="/admin/operations/billing">Atur Ulang</Link></div>
  </form>
  <p className="admin-operations-note">Menampilkan {visible.length?(page-1)*pageSize+1:0}–{Math.min(page*pageSize,filtered.length)} dari {filtered.length} invoice yang cocok.</p>
  {visible.length===0?<section className="admin-operations-empty">{invoices.length===0?"Belum ada invoice.":"Tidak ada invoice yang cocok dengan pencarian atau filter."}</section>:<section className="admin-billing-list" aria-label="Daftar invoice">
   {visible.map(invoice=><article className="admin-meeting-card" key={invoice.id}>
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
    <div className="admin-operations-actions" style={{marginTop:12}}><Link className="mpin-button mpin-button-secondary" href={`/admin/operations/reports?period=${invoice.monthYear}`}>Buka Laporan Progres Bulanan</Link></div>
    <InvoiceActions invoiceId={invoice.id} status={invoice.status} reportPublished={invoice.reportPublished}/>
   </article>)}
  </section>}
  {filtered.length>pageSize?<nav aria-label="Navigasi halaman invoice" style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,marginTop:18}}><Link aria-disabled={page<=1} className="mpin-button mpin-button-secondary" href={pageUrl(Math.max(1,page-1),filters)}>Sebelumnya</Link><span>Halaman {page} dari {pages}</span><Link aria-disabled={page>=pages} className="mpin-button mpin-button-secondary" href={pageUrl(Math.min(pages,page+1),filters)}>Berikutnya</Link></nav>:null}
  <aside className="admin-operations-note"><strong>Integritas data</strong><p>Invoice historis berstatus Lunas tanpa catatan pembayaran tetap ditandai untuk rekonsiliasi. Jangan membuat catatan pembayaran pengganti secara otomatis.</p></aside>
 </main>;
}