import { notFound } from "next/navigation";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = {
  title: "Verifikasi Sertifikat | bits2bytes",
  robots: { index: false, follow: false },
};

const tierLabel = (tier: string) => ({
  excellent: "Excellent",
  achievement: "Achievement",
  completion: "Completion",
  participant: "Participation",
}[tier] ?? "Tidak diketahui");

const dateLabel = (value: string) => new Date(value).toLocaleDateString("id-ID", {
  day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta",
});

export default async function VerifyCertificatePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(token)) notFound();

  const admin = createSupabaseAdminClient();
  const { data: certificate, error } = await admin
    .from("certificates")
    .select("student_id,module_id,score,tier,certificate_number,issued_at")
    .eq("verification_token", token)
    .maybeSingle();

  if (error || !certificate) notFound();

  const [profileResult, moduleResult] = await Promise.all([
    admin.from("profiles").select("full_name").eq("id", certificate.student_id).maybeSingle(),
    admin.from("modules").select("title").eq("id", certificate.module_id).maybeSingle(),
  ]);
  if (profileResult.error || moduleResult.error || !moduleResult.data) notFound();

  return (
    <main className="page studio-public-stage" style={{ maxWidth: 760, margin: "0 auto", padding: "32px 18px" }}>
      <section className="admin-meeting-card studio-cert-plaque">
        <div className="studio-cert-header">
          <div>
            <p className="mpin-eyebrow"><span className="site-wordmark">bits<span className="site-brand-accent">2</span>bytes</span> · VERIFIKASI SERTIFIKAT</p>
            <h1 style={{ margin: "8px 0 4px" }}>Sertifikat Valid</h1>
            <p style={{ marginTop: 4 }}>Sertifikat ini tercatat dalam sistem bits2bytes.</p>
          </div>
          <svg
            className="studio-cert-seal"
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 56 56"
            fill="none"
          >
            <circle cx="28" cy="28" r="24" fill="var(--v6-color-success-soft, #DCFCE7)" stroke="var(--v6-color-success-border, #86EFAC)" strokeWidth="2" />
            <polygon points="28,9 33,19.5 44.5,21 36,29 38,40.5 28,35 18,40.5 20,29 11.5,21 23,19.5" fill="var(--v6-color-star-filled, #A77B13)" opacity="0.22" />
            <circle cx="28" cy="28" r="14" fill="var(--v6-color-success, #16A34A)" />
            <path d="M22 28.5L26 32.5L34.5 23.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="admin-billing-totals">
          <div><span>Nomor sertifikat</span><strong>{certificate.certificate_number}</strong></div>
          <div><span>Nama penerima</span><strong>{profileResult.data?.full_name?.trim() || "Nama belum tersedia"}</strong></div>
          <div><span>Program</span><strong>{moduleResult.data.title}</strong></div>
          {certificate.tier !== "completion" ? (
            <div>
              <span>Nilai</span>
              <strong>{typeof certificate.score === "number" && Number.isFinite(certificate.score) ? `${certificate.score}/100` : "Belum dinilai"}</strong>
            </div>
          ) : null}
          <div><span>Predikat</span><strong>{tierLabel(certificate.tier)}</strong></div>
          <div><span>Tanggal terbit</span><strong>{dateLabel(certificate.issued_at)}</strong></div>
        </div>
        <p style={{ marginBottom: 0, color: "var(--v6-color-text-muted, #5E6B64)", fontSize: 13 }}>Verifikasi dilakukan langsung terhadap catatan sertifikat bits2bytes. Data akun dan informasi internal siswa tidak ditampilkan.</p>
      </section>
    </main>
  );
}
