import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import QRCode from "qrcode";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getAdminCertificateSignatureUrl } from "@/lib/admin/certificate-signature";
import CertificateTemplate, { type CertificateTier } from "@/components/certificates/CertificateTemplate";
import workspace from "@/components/certificates/CertificateWorkspace.module.css";
import PrintCertificateButton from "../[certificateId]/print/print-button";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Pratinjau Template Sertifikat | Bits2Bytes",
  robots: { index: false, follow: false },
};

const TIERS: CertificateTier[] = ["excellent", "achievement", "completion", "participant"];
const TIER_LABEL: Record<CertificateTier, string> = {
  excellent: "Excellent",
  achievement: "Achievement",
  completion: "Completion",
  participant: "Participation",
};
const SAMPLE_SCORES: Partial<Record<CertificateTier, number>> = {
  excellent: 96,
  achievement: 76,
  participant: 48,
};

async function resolveOrigin(): Promise<string> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const proto = requestHeaders.get("x-forwarded-proto") ?? "https";
  if (host) return `${proto}://${host}`;
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  return configured || "https://bits2bytes.vercel.app";
}

export default async function CertificateTemplatePreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ tier?: string }>;
}) {
  try {
    await requireAdmin();
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }

  const params = await searchParams;
  const tier: CertificateTier = TIERS.includes(params.tier as CertificateTier)
    ? params.tier as CertificateTier
    : "excellent";
  const verificationPath = "/verify/certificate/00000000-0000-4000-8000-000000000001";
  const verificationUrl = `${await resolveOrigin()}${verificationPath}`;
  const [qrDataUrl, signatureImageUrl] = await Promise.all([
    QRCode.toDataURL(verificationUrl, {
      margin: 1,
      width: 180,
      color: { dark: "#102B55", light: "#FFFFFF" },
    }),
    getAdminCertificateSignatureUrl(),
  ]);

  return (
    <main className={workspace.workspace}>
      <header className={workspace.previewToolbar + " no-print"}>
        <div className={workspace.previewHeading}>
          <p className="mpin-eyebrow">BITS2BYTES · ADMIN</p>
          <h1>Pratinjau Template Sertifikat</h1>
          <p>Contoh fiktif untuk memeriksa tampilan keempat predikat. Tidak tersimpan sebagai sertifikat.</p>
        </div>
        <div className={workspace.previewActions}>
          <PrintCertificateButton certificateNumber="B2B-20261231-PREVIEW01" tier={tier} />
          <Link className="mpin-button mpin-button-secondary" href="/admin/operations/certificates">Kembali ke sertifikat</Link>
        </div>
        <nav className={workspace.switcher} aria-label="Pilih predikat sertifikat">
          {TIERS.map((item) => (
            <Link
              key={item}
              href={`/admin/operations/certificates/preview?tier=${item}`}
              className={`${workspace.tierLink} ${item === tier ? workspace.tierLinkActive : ""}`}
              aria-current={item === tier ? "page" : undefined}
            >
              {TIER_LABEL[item]}
            </Link>
          ))}
        </nav>
      </header>

      <section className={workspace.stage} aria-label="Contoh sertifikat A4 landscape">
        <CertificateTemplate
          certificateNumber="B2B-20261231-PREVIEW01"
          recipientName="Nadia Pratama"
          moduleTitle="Scratch Creative Explorer · Sample Module"
          tier={tier}
          score={SAMPLE_SCORES[tier] ?? null}
          issueSource={tier === "completion" ? "manual" : "assessment"}
          issuedAt="2026-12-31T05:00:00.000Z"
          issuerName={null}
          verificationQrDataUrl={qrDataUrl}
          signatureImageUrl={signatureImageUrl}
          preview
        />
      </section>
    </main>
  );
}
