import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getAdminCertificates } from "@/lib/admin/certificates";
import CertificateSignaturePanel from "@/components/certificates/CertificateSignaturePanel";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const tierLabel = (tier: string) => ({
  excellent: "Excellent",
  achievement: "Achievement",
  completion: "Completion",
  participant: "Participation",
}[tier] ?? "Perlu diperiksa");

const sourceLabel = (source: string) => source === "assessment" ? "Final Boss" : source === "manual" ? "Manual oleh Admin" : "Sumber tidak dikenal";
const dateLabel = (value: string) => new Date(value).toLocaleDateString("id-ID", {
  day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta",
});

export default async function AdminCertificatesPage() {
  try {
    await requireAdmin();
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }

  const certificates = await getAdminCertificates();

  return (
    <main className="page admin-operations">
      <header className="admin-operations-header">
        <div>
          <p className="mpin-eyebrow">BITS2BYTES · OPERATIONS</p>
          <h1>Sertifikat</h1>
          <p>Daftar sertifikat yang sudah diterbitkan dan tautan verifikasi publik.</p>
        </div>
        <div className="admin-operations-actions">
          <Link className="mpin-button mpin-button-secondary" href="/admin/operations/certificates/preview">Pratinjau Template</Link>
          <Link className="mpin-button mpin-button-secondary" href="/admin/operations">Kembali ke Operasional</Link>
        </div>
      </header>

      <CertificateSignaturePanel />

      <section className="admin-operations-metrics" aria-label="Ringkasan sertifikat">
        <article className="admin-operations-metric"><span>Total sertifikat</span><strong>{certificates.length.toLocaleString("id-ID")}</strong></article>
        <article className="admin-operations-metric"><span>Diterbitkan dari Final Boss</span><strong>{certificates.filter((item) => item.issueSource === "assessment").length.toLocaleString("id-ID")}</strong></article>
        <article className="admin-operations-metric"><span>Diterbitkan manual</span><strong>{certificates.filter((item) => item.issueSource === "manual").length.toLocaleString("id-ID")}</strong></article>
      </section>

      {certificates.length === 0 ? (
        <section className="admin-operations-empty">Belum ada sertifikat yang diterbitkan.</section>
      ) : (
        <section className="admin-meeting-list" aria-label="Daftar sertifikat">
          {certificates.map((certificate) => (
            <article className="admin-meeting-card" key={certificate.id}>
              <div className="admin-meeting-card-header">
                <div>
                  <p className="mpin-eyebrow">SERTIFIKAT · {certificate.certificateNumber}</p>
                  <h2>{certificate.studentName}</h2>
                  <p>{certificate.moduleTitle} · {dateLabel(certificate.issuedAt)}</p>
                </div>
                <span className="admin-operations-live">{tierLabel(certificate.tier)}</span>
              </div>
              <div className="admin-billing-totals">
                <div><span>Nilai</span><strong>{certificate.tier === "completion" ? "Tidak ditampilkan" : `${certificate.score}/100`}</strong></div>
                <div><span>Sumber penerbitan</span><strong>{sourceLabel(certificate.issueSource)}</strong></div>
                <div><span>Diterbitkan oleh</span><strong>{certificate.issuerName ?? "Penerbit tidak tercatat"}</strong></div>
              </div>
              <p><Link href={certificate.verificationPath} target="_blank" rel="noreferrer">Buka halaman verifikasi</Link> · <Link href={`/admin/operations/certificates/${certificate.id}/print`} target="_blank" rel="noreferrer">Cetak sertifikat</Link></p>
            </article>
          ))}
        </section>
      )}
      {certificates.length === 100 ? <p className="lesson-empty">Menampilkan 100 sertifikat terbaru. Riwayat lama tetap tersimpan.</p> : null}

      <aside className="admin-operations-note">
        <strong>Aturan penerbitan dan integritas</strong>
        <p>Sertifikat Final Boss diterbitkan dalam transaksi yang sama dengan penyimpanan hasil ujian. Nilai dan predikat ditentukan server; nomor sertifikat, token verifikasi, serta batas satu sertifikat per siswa per modul dilindungi constraint database. Halaman ini hanya membaca data dan tidak mengubah sertifikat historis.</p>
      </aside>
    </main>
  );
}
