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

function TierEmblem({ tier }: { tier: CertificateTier }) {
  if (tier === "excellent") {
    return (
      <svg className={styles.emblem} viewBox="0 0 48 48" role="img" aria-label="Gold excellence seal">
        <circle cx="24" cy="21" r="15" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="24" cy="21" r="11" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="m24 11 2.8 6 6.6.8-4.8 4.7 1.2 6.6-5.8-3.2-5.8 3.2 1.2-6.6-4.8-4.7 6.6-.8L24 11Z" fill="currentColor" />
        <path d="m16 34 2 11 6-4 6 4 2-11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    );
  }
  if (tier === "achievement") {
    return (
      <svg className={styles.emblem} viewBox="0 0 48 48" role="img" aria-label="Achievement geometric ribbon">
        <path d="M24 4 43 16v16L24 44 5 32V16L24 4Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="m24 12 11 12-11 12L13 24 24 12Z" fill="currentColor" opacity=".2" />
        <path d="m17 24 5 5 10-11" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (tier === "completion") {
    return (
      <svg className={styles.emblem} viewBox="0 0 48 48" role="img" aria-label="Completion milestone emblem">
        <circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
        <path d="m16 24 5.5 5.5L33 18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg className={styles.emblem} viewBox="0 0 48 48" role="img" aria-label="Participation geometric emblem">
      <path d="M8 8h12M8 8v12M40 8H28M40 8v12M8 40h12M8 40V28M40 40H28M40 40V28" fill="none" stroke="currentColor" strokeWidth="2" />
      {Array.from({ length: 9 }, (_, index) => (
        <circle key={index} cx={17 + (index % 3) * 7} cy={17 + Math.floor(index / 3) * 7} r="1.8" fill="currentColor" />
      ))}
    </svg>
  );
}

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
  issuedAt,
  issuerName,
  verificationQrDataUrl,
  signatureImageUrl = null,
  preview = false,
}: CertificateTemplateProps) {
  const copy = TIER_COPY[tier];

  return (
    <article className={styles.sheet} data-tier={tier} aria-label={copy.title + " " + certificateNumber}>
      <div className={styles.frame} aria-hidden="true" />
      {preview ? <div className={styles.previewMark}>PRATINJAU · CONTOH</div> : null}

      <header className={styles.brand}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.brandLogo} src="/logo/b2b-green-256.webp" alt="Logo resmi Bits2Bytes" data-testid="certificate-logo" />
        <span className={styles.brandDivider} />
        <p>BITS2BYTES <span>·</span> DIGITAL CERTIFICATE</p>
      </header>

      <section className={styles.content}>
        <div className={styles.emblemWrap}><TierEmblem tier={tier} /></div>
        <p className={styles.kicker}>LEARNING RECOGNITION</p>
        <h1 className={styles.title}>{copy.title}</h1>
        <p className={styles.intro}>Proudly presented to</p>
        <h2 className={styles.recipient}>{recipientName}</h2>
        <p className={styles.description}>{copy.description}</p>
        <p className={styles.module}>{moduleTitle}</p>
        <div className={styles.achievement} aria-label={copy.label + " distinction"}>
          <span className={styles.tierLabel}>DISTINCTION</span>
          <strong className={styles.tier}>{copy.label}</strong>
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
          <span>Scan to verify score &amp; learning details</span>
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
