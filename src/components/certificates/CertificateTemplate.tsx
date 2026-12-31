import styles from "./CertificateTemplate.module.css";

export type CertificateTier = "excellent" | "achievement" | "completion" | "participant";

export type CertificateTemplateProps = {
  certificateNumber: string;
  recipientName: string;
  moduleTitle: string;
  tier: CertificateTier;
  score?: number | null;
  issueSource: "assessment" | "manual";
  issuedAt: string;
  issuerName: string | null;
  verificationQrDataUrl: string;
  signatureImageUrl?: string | null;
  preview?: boolean;
};

const TIER_COPY: Record<CertificateTier, { label: string; title: string; description: string }> = {
  excellent: {
    label: "Excellent",
    title: "Certificate of Excellence",
    description: "for outstanding performance and exceptional dedication in completing the learning module",
  },
  achievement: {
    label: "Achievement",
    title: "Certificate of Achievement",
    description: "for demonstrated achievement, effort, and commitment throughout the learning module",
  },
  completion: {
    label: "Completion",
    title: "Certificate of Completion",
    description: "for active participation and successful completion of the workshop or learning activities",
  },
  participant: {
    label: "Participation",
    title: "Certificate of Participation",
    description: "in recognition of participation in the learning module and its activities",
  },
};

function formatIssuedDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Tanggal tidak tersedia";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

export default function CertificateTemplate({
  certificateNumber,
  recipientName,
  moduleTitle,
  tier,
  score,
  issueSource,
  issuedAt,
  issuerName,
  verificationQrDataUrl,
  signatureImageUrl = null,
  preview = false,
}: CertificateTemplateProps) {
  const copy = TIER_COPY[tier];
  const showScore = issueSource === "assessment" && tier !== "completion" && typeof score === "number";

  return (
    <article className={styles.sheet} data-tier={tier} aria-label={copy.title + " " + certificateNumber}>
      <div className={styles.frame} aria-hidden="true" />
      {preview ? <div className={styles.previewMark}>PRATINJAU · CONTOH</div> : null}

      <header className={styles.brand}>
        <span className={styles.brandMark}>bits<span>2</span>bytes</span>
        <span className={styles.brandDivider} />
        <p>BITS2BYTES <span>·</span> DIGITAL CERTIFICATE</p>
      </header>

      <section className={styles.content}>
        <p className={styles.kicker}>LEARNING RECOGNITION</p>
        <h1 className={styles.title}>{copy.title}</h1>
        <p className={styles.intro}>Proudly presented to</p>
        <h2 className={styles.recipient}>{recipientName}</h2>
        <p className={styles.description}>{copy.description}</p>
        <p className={styles.module}>{moduleTitle}</p>
        <div className={styles.achievement}>
          <span className={styles.tierLabel}>DISTINCTION</span>
          <strong className={styles.tier}>{copy.label}</strong>
          {showScore ? <span className={styles.score}>Score <strong>{score}/100</strong></span> : null}
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerMeta}>
          <p><span>Certificate number</span><strong>{certificateNumber}</strong></p>
          <p><span>Date issued</span><strong>{formatIssuedDate(issuedAt)}</strong></p>
        </div>
        <div className={styles.qrBlock}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={verificationQrDataUrl} alt="QR Code verifikasi sertifikat" />
          <span>Scan to verify</span>
        </div>
        <div className={styles.signature}>
          <span>Authorized signature</span>
          {signatureImageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={styles.signatureImage} src={signatureImageUrl} alt="Tanda tangan penerbit" />
          ) : null}
          <i />
          <strong>{issuerName?.trim() || "Dwi Santoso S.T."}</strong>
          <small>Tim Akademik Bits2Bytes</small>
        </div>
      </footer>
      <div className={styles.cornerAccent} aria-hidden="true" />
    </article>
  );
}
