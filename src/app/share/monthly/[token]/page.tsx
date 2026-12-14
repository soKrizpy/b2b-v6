import { notFound } from "next/navigation";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { hashInvoiceShareToken, verifyInvoiceShareToken } from "@/lib/billing/invoice-share-token";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = { title: "Laporan Progres & Tagihan | bits2bytes", robots: { index: false, follow: false } };
const money = (amount: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);
const date = (value: string | null) => value ? new Date(value).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }) : "—";
function monthRange(period: string) {
  const [year, month] = period.split("-").map(Number);
  return {
    start: new Date(Date.UTC(year, month - 1, 1) - 7 * 60 * 60 * 1000).toISOString(),
    end: new Date(Date.UTC(year, month, 1) - 7 * 60 * 60 * 1000).toISOString(),
  };
}

export default async function SharedMonthlyReportPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const payload = verifyInvoiceShareToken(token);
  if (!payload) notFound();
  const admin = createSupabaseAdminClient();
  const { data: activeLink, error: linkError } = await admin.from("invoice_share_links")
    .select("token_hash,expires_at").eq("invoice_id", payload.invoiceId)
    .eq("token_hash", hashInvoiceShareToken(token))
    .gt("expires_at", new Date().toISOString()).maybeSingle();
  if (linkError || !activeLink) notFound();
  const { data: invoice, error: invoiceError } = await admin.from("invoices")
    .select("id,student_id,month_year,total_meetings,attended_meetings,price_per_meeting,total_amount,status,issued_at,paid_at")
    .eq("id", payload.invoiceId).maybeSingle();
  if (invoiceError || !invoice || !invoice.student_id || !["sent", "paid"].includes(invoice.status ?? "")) notFound();
  const range = monthRange(invoice.month_year);
  const [reportResult, studentResult, itemsResult, meetingsResult] = await Promise.all([
    admin.from("monthly_evaluations").select("period,rating,summary,strengths,next_goals,published_at")
      .eq("student_id", invoice.student_id).eq("period", invoice.month_year).eq("status", "published").maybeSingle(),
    admin.from("students").select("full_name").eq("id", invoice.student_id).maybeSingle(),
    admin.from("invoice_items").select("description,session_date,amount").eq("invoice_id", invoice.id).order("session_date", { ascending: true }).limit(100),
    admin.from("meetings").select("id,meeting_date,title,topic_id")
      .eq("completion_status", "selesai").is("deleted_at", null)
      .gte("meeting_date", range.start).lt("meeting_date", range.end).order("meeting_date", { ascending: true }).limit(1000),
  ]);
  if (reportResult.error || !reportResult.data || studentResult.error || itemsResult.error || !itemsResult.data || meetingsResult.error || !meetingsResult.data) notFound();
  const meetingIds = meetingsResult.data.map((row) => Number(row.id));
  const operational = isOperationalLessonEngineEnabled();
  const sessionReportResult = meetingIds.length
    ? operational
      ? await admin.from("session_reports").select("*")
          .eq("student_id", invoice.student_id).eq("status", "submitted")
          .in("meeting_id", meetingIds).limit(500)
      : await admin.from("stage3_test_session_reports")
          .select("meeting_id,topic_id,tutor_id,taught_content,strengths,difficulties,feedback,next_practice,tutor_note,evaluation")
          .eq("student_id", invoice.student_id).eq("status", "submitted")
          .in("meeting_id", meetingIds).limit(500)
    : { data: [], error: null };
  if (sessionReportResult.error || !sessionReportResult.data) notFound();
  const rawSessionReports = sessionReportResult.data as unknown as Array<Record<string, unknown>>;
  const sessionReports = rawSessionReports.map((session) => ({
    meeting_id: Number(session.meeting_id),
    topic_id: Number(session.topic_id),
    tutor_id: String(session.tutor_id),
    taught_content: String(session.taught_content ?? session.activities ?? ""),
    strengths: String(session.strengths ?? session.achievements ?? ""),
    difficulties: String(session.difficulties ?? ""),
    feedback: String(session.feedback ?? session.solutions ?? ""),
    next_practice: String(session.next_practice ?? session.parent_recommendations ?? ""),
    tutor_note: String(session.tutor_note ?? ""),
    evaluation: session.evaluation && typeof session.evaluation === "object"
      ? session.evaluation as Record<string, unknown> : {},
  }));
  const topicIds = [...new Set(sessionReports.map((row) => Number(row.topic_id)))];
  const tutorIds = [...new Set(sessionReports.map((row) => String(row.tutor_id)))];
  const [topicsResult, tutorsResult] = await Promise.all([
    topicIds.length ? admin.from("topics").select("id,title").in("id", topicIds) : Promise.resolve({ data: [], error: null }),
    tutorIds.length ? admin.from("profiles").select("id,full_name").in("id", tutorIds) : Promise.resolve({ data: [], error: null }),
  ]);
  if (topicsResult.error || tutorsResult.error || !topicsResult.data || !tutorsResult.data) notFound();
  const meetingById = new Map(meetingsResult.data.map((row) => [Number(row.id), row]));
  const topicById = new Map(topicsResult.data.map((row) => [Number(row.id), row.title]));
  const tutorById = new Map(tutorsResult.data.map((row) => [row.id, row.full_name]));
  const report = reportResult.data;
  const name = studentResult.data?.full_name?.trim() || "Siswa bits2bytes";
  return <main className="page" style={{ maxWidth: 820, margin: "0 auto", padding: "28px 18px" }}>
    <header style={{ marginBottom: 24 }}>
      <p className="mpin-eyebrow"><span className="site-wordmark">bits<span className="site-brand-accent">2</span>bytes</span> · LAPORAN BULANAN</p>
      <h1 style={{ margin: "6px 0" }}>Laporan Progres</h1>
      <p style={{ opacity: .75 }}>{name} · Periode {invoice.month_year}</p>
    </header>
    <section className="admin-meeting-card">
      <h2>Perkembangan Belajar</h2>
      {report.rating ? <p><strong>Evaluasi:</strong> {report.rating}</p> : null}
      <h3>Ringkasan</h3><p style={{ whiteSpace: "pre-wrap" }}>{report.summary}</p>
      <h3>Kekuatan yang Terlihat</h3><p style={{ whiteSpace: "pre-wrap" }}>{report.strengths}</p>
      <h3>Target Berikutnya</h3><p style={{ whiteSpace: "pre-wrap" }}>{report.next_goals}</p>
    </section>
    <section className="admin-meeting-card" style={{ marginTop: 16 }}>
      <h2>Catatan Perkembangan per Sesi</h2>
      {sessionReports.length ? sessionReports.map((session) => {
        const meeting = meetingById.get(Number(session.meeting_id));
        const scores = session.evaluation && typeof session.evaluation === "object" ? session.evaluation as Record<string, unknown> : {};
        return <article key={session.meeting_id} style={{ padding: "12px 0", borderBottom: "1px solid var(--border, #e5e7eb)" }}>
          <p className="mpin-eyebrow">{date(meeting?.meeting_date ?? null)} · {topicById.get(Number(session.topic_id)) ?? "Topik belajar"}</p>
          <h3 style={{ margin: "4px 0" }}>{meeting?.title ?? "Sesi belajar"}</h3>
          <p style={{ opacity: .7 }}>Tutor: {tutorById.get(String(session.tutor_id)) ?? "Tutor"}</p>
          {session.taught_content && <p><b>Materi:</b> {session.taught_content}</p>}
          {session.strengths && <p><b>Kekuatan:</b> {session.strengths}</p>}
          {session.difficulties && <p><b>Tantangan:</b> {session.difficulties}</p>}
          {session.feedback && <p><b>Evaluasi sesi:</b> {session.feedback}</p>}
          {session.next_practice && <p><b>Latihan berikutnya:</b> {session.next_practice}</p>}
          <p style={{ whiteSpace: "pre-wrap" }}><b>Catatan Tutor:</b> {session.tutor_note || "Tidak ada catatan."}</p>
          <small>
            Penilaian:{" "}
            {Object.entries(scores)
              .filter(([, value]) => typeof value === "number" && Number.isFinite(value))
              .map(([key, value]) => key.replaceAll("_", " ") + " " + String(value) + "/5")
              .join(" · ") || "Belum dinilai"}
          </small>
        </article>;
      }) : <p>Belum ada catatan sesi yang dapat ditampilkan.</p>}
    </section>
    <section className="admin-meeting-card" style={{ marginTop: 16 }}>
      <div className="admin-meeting-card-header"><div><p className="mpin-eyebrow">RINCIAN TAGIHAN</p><h2>Tagihan {invoice.month_year}</h2></div>
        <span className="admin-operations-live">{invoice.status === "paid" ? "Lunas" : "Menunggu Pembayaran"}</span></div>
      <div className="admin-billing-totals">
        <div><span>Sesi dihadiri / total sesi</span><strong>{invoice.attended_meetings} / {invoice.total_meetings}</strong></div>
        <div><span>Tarif per sesi</span><strong>{money(invoice.price_per_meeting)}</strong></div>
        <div><span>Total tagihan</span><strong>{money(invoice.total_amount)}</strong></div>
      </div>
      <ul>{itemsResult.data.map((item, index) => <li key={index} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "8px 0" }}>
        <span>{item.description || "Sesi belajar"} · {date(item.session_date)}</span><strong>{money(item.amount)}</strong>
      </li>)}</ul>
      {invoice.status === "paid" ? <p>Pembayaran telah dikonfirmasi oleh Admin.</p> : <p>Silakan konfirmasi pembayaran melalui WhatsApp Admin.</p>}
    </section>
    <footer style={{ marginTop: 18, opacity: .65, fontSize: 13 }}>Tautan privat untuk keluarga siswa. Berlaku 30 hari sejak diterbitkan; jangan teruskan kepada pihak lain.</footer>
  </main>;
}
