import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import QRCode from "qrcode";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getAdminCertificateById } from "@/lib/admin/certificates";
import { getAdminCertificateSignatureUrl } from "@/lib/admin/certificate-signature";
import CertificateTemplate, { type CertificateTier } from "@/components/certificates/CertificateTemplate";
import workspace from "@/components/certificates/CertificateWorkspace.module.css";
import PrintCertificateButton from "./print-button";

export const dynamic = "force-dynamic";

const VALID_TIERS: CertificateTier[] = ["excellent", "achievement", "completion", "participant"];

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

  if (!VALID_TIERS.includes(certificate.tier as CertificateTier)) {
    return (
      <main className="page" style={{ padding: 24 }}>
        <h1>Sertifikat belum dapat dicetak</h1>
        <p>Tingkat sertifikat ini tidak dikenali sistem. Periksa data sertifikat sebelum mencetak.</p>
      </main>
    );
  }

  const origin = await resolveOrigin();
  if (!origin) notFound();
  const [qrDataUrl, signatureImageUrl] = await Promise.all([
    QRCode.toDataURL(`${origin}${certificate.verificationPath}`, {
      margin: 1,
      width: 180,
      color: { dark: "#102B55", light: "#FFFFFF" },
    }),
    getAdminCertificateSignatureUrl(),
  ]);

  return (
    <main className={workspace.workspace}>
      <div className={workspace.toolbar + " no-print"}>
        <PrintCertificateButton certificateNumber={certificate.certificateNumber} />
        <a className="mpin-button mpin-button-secondary" href="/admin/operations/certificates">Kembali ke registri</a>
      </div>
      <CertificateTemplate
        certificateNumber={certificate.certificateNumber}
        recipientName={certificate.studentName}
        moduleTitle={certificate.moduleTitle}
        tier={certificate.tier as CertificateTier}
        score={certificate.score}
        issueSource={certificate.issueSource === "manual" ? "manual" : "assessment"}
        issuedAt={certificate.issuedAt}
        issuerName={certificate.issuerName}
        verificationQrDataUrl={qrDataUrl}
        signatureImageUrl={signatureImageUrl}
      />
    </main>
  );
}
