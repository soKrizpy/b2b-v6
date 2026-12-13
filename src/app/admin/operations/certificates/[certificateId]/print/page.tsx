import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import QRCode from "qrcode";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getAdminCertificateById } from "@/lib/admin/certificates";
import PrintCertificateButton from "./print-button";

export const dynamic = "force-dynamic";

const TIER_LABEL: Record<string, string> = {
  excellent: "Excellent",
  achievement: "Achievement",
  participant: "Participant",
  completion: "Completion",
};

const dateLabel = (value: string) => new Date(value).toLocaleDateString("id-ID", {
  day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta",
});

async function resolveOrigin(): Promise<string | null> {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (configured) return configured;
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  if (!host) return null;
  const proto = requestHeaders.get("x-forwarded-proto") ?? "https";
  return `${proto}://${host}`;
}

export default async function AdminCertificatePrintPage({
  params,
}: {
  params: Promise<{ certificateId: string }>;
}) {
  try {
    await requireAdmin();
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }

  const { certificateId } = await params;
  if (!/^[1-9][0-9]{0,15}$/.test(certificateId)) notFound();

  const certificate = await getAdminCertificateById(Number(certificateId));
  if (!certificate) notFound();

  const tierName = TIER_LABEL[certificate.tier];
  if (!tierName) {
    return (
      <main className="page" style={{ padding: 24 }}>
        <h1>Sertifikat belum dapat dicetak</h1>
        <p>Tingkat sertifikat ini tidak dikenali sistem. Periksa data sertifikat sebelum mencetak.</p>
      </main>
    );
  }

  const origin = await resolveOrigin();
  if (!origin) notFound();
  const verifyUrl = `${origin}${certificate.verificationPath}`;
  const qrDataUrl = await QRCode.toDataURL(verifyUrl, {
    margin: 1,
    width: 160,
    color: { dark: "#102B55", light: "#FFFFFF" },
  });

  return (
    <main className="cert-print-page">
      <style>{`
        @page { size: A4 landscape; margin: 0; }
        .cert-print-page { min-height: 100vh; display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 24px; background: #eef2f7; }
        .cert-sheet { box-sizing: border-box; width: 1123px; max-width: 100%; aspect-ratio: 297 / 210; background: #fff; color: #102B55; border: 12px solid #102B55; outline: 3px solid #B7E432; outline-offset: -26px; padding: 52px 72px; display: flex; flex-direction: column; justify-content: space-between; text-align: center; font-family: Georgia, "Times New Roman", serif; }
        .cert-eyebrow { margin: 0; font: 700 13px/1.2 system-ui, sans-serif; letter-spacing: 0.18em; }
        .cert-title { margin: 8px 0 0; font-size: 44px; font-weight: 700; }
        .cert-label { margin: 18px 0 0; font-size: 18px; font-style: italic; }
        .cert-name { margin: 6px 0 0; font-size: 46px; font-weight: 700; border-bottom: 2px solid #B7E432; display: inline-block; padding: 0 24px 4px; }
        .cert-module { margin: 14px 0 0; font-size: 18px; }
        .cert-module strong { font-size: 22px; }
        .cert-tier { margin: 14px auto 0; display: inline-block; padding: 6px 18px; border-radius: 999px; background: #102B55; color: #fff; font: 700 15px/1.2 system-ui, sans-serif; }
        .cert-footer { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; font: 14px/1.5 system-ui, sans-serif; text-align: left; }
        .cert-footer img { width: 120px; height: 120px; }
        .cert-meta { margin: 0; }
        .cert-issuer { margin: 0; font: 13px/1.4 system-ui, sans-serif; }
        .cert-toolbar { display: flex; gap: 12px; align-items: center; }
        @media print {
          body { background: #fff; }
          .cert-print-page { background: #fff; padding: 0; gap: 0; min-height: 0; display: block; }
          .cert-sheet { width: 297mm; height: 210mm; aspect-ratio: auto; border-width: 10px; padding: 14mm 18mm; }
          .no-print, .admin-sidebar, .admin-topbar { display: none !important; }
        }
      `}</style>

      <div className="cert-toolbar no-print">
        <PrintCertificateButton />
        <a className="mpin-button mpin-button-secondary" href="/admin/operations/certificates">Kembali ke registri</a>
      </div>

      <article className="cert-sheet" aria-label={`Sertifikat ${certificate.certificateNumber}`}>
        <div>
          <p className="cert-eyebrow">BITS2BYTES · SERTIFIKAT DIGITAL</p>
          <h1 className="cert-title">Sertifikat Penyelesaian Modul</h1>
          <p className="cert-label">Diberikan kepada</p>
          <p className="cert-name">{certificate.studentName}</p>
          <p className="cert-label">atas keberhasilan menyelesaikan modul</p>
          <p className="cert-module"><strong>{certificate.moduleTitle}</strong></p>
          <span className="cert-tier">Predikat {tierName} · Nilai {certificate.score}/100</span>
        </div>

        <div className="cert-footer">
          <div>
            <p className="cert-meta"><strong>Nomor sertifikat</strong><br />{certificate.certificateNumber}</p>
            <p className="cert-meta"><strong>Tanggal terbit</strong><br />{dateLabel(certificate.issuedAt)}</p>
          </div>
          <div style={{ textAlign: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qrDataUrl} alt={`Kode QR verifikasi untuk sertifikat ${certificate.certificateNumber}`} />
            <p className="cert-issuer" style={{ marginTop: 4 }}>Pindai untuk verifikasi</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p className="cert-issuer">Diterbitkan oleh</p>
            <p className="cert-meta"><strong>{certificate.issuerName ?? "Admin Bits2Bytes"}</strong></p>
          </div>
        </div>
      </article>
    </main>
  );
}
