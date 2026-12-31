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
    description: "For outstanding mastery, creativity, and dedication in successfully completing the learning module",
  },
  achievement: {
    label: "Achievement",
    title: "Certificate of Achievement",
    description: "For remarkable skill growth, perseverance, and strong achievement throughout the learning module",
  },
  completion: {
    label: "Completion",
    title: "Certificate of Completion",
    description: "For active engagement, curiosity, and successfully completing every session of this learning program",
  },
  participant: {
    label: "Participation",
    title: "Certificate of Participation",
    description: "With warm appreciation for your enthusiasm, curiosity, and active participation throughout this learning journey",
  },
};

function TierEmblem({ tier }: { tier: CertificateTier }) {
  if (tier === "excellent") {
    return (
      <svg className={styles.emblem} viewBox="0 0 48 48" role="img" aria-label="Gold excellence seal">
        <circle cx="24" cy="21" r="19" fill="none" stroke="currentColor" strokeWidth="1" />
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
        <path d="M24 3 44 15v18L24 45 4 33V15L24 3Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M24 9 38 17v14L24 39 10 31V17L24 9Z" fill="currentColor" opacity=".15" />
        <path d="m17 24 5 5 10-11" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (tier === "completion") {
    return (
      <svg className={styles.emblem} viewBox="0 0 48 48" role="img" aria-label="Completion milestone emblem">
        <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="24" cy="24" r="16" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="24" cy="24" r="11" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="m16 24 5.5 5.5L33 18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg className={styles.emblem} viewBox="0 0 48 48" role="img" aria-label="Participation geometric emblem">
      <path d="M5 5h14M5 5v14M43 5H29M43 5v14M5 43h14M5 43V29M43 43H29M43 43V29" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M11 11h26v26H11z" fill="none" stroke="currentColor" strokeWidth="1" />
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
      <svg className={styles.batikSideLeft} viewBox="0 0 72 900" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id="certificate-batik-b2b" width="72" height="90" patternUnits="userSpaceOnUse">
            <path d="M36 4 60 27 36 50 12 27Z M36 40 60 63 36 86 12 63Z" fill="none" stroke="var(--tier-secondary)" strokeWidth="5" />
            <path d="M36 15 48 27 36 39 24 27Z M36 51 48 63 36 75 24 63Z" fill="none" stroke="#fff" strokeWidth="2" />
            <path d="M4 0 20 16 4 32M68 0 52 16 68 32M4 58 20 74 4 90M68 58 52 74 68 90" fill="none" stroke="var(--tier-secondary)" strokeWidth="3" />
            <path d="M36 23 40 27 36 31 32 27ZM36 59 40 63 36 67 32 63Z" fill="#102B55" />
            <circle cx="8" cy="45" r="3" fill="#102B55" />
            <circle cx="64" cy="45" r="3" fill="#102B55" />
          </pattern>
        </defs>
        <rect width="72" height="900" fill="var(--tier-accent)" />
        <rect width="72" height="900" fill="url(#certificate-batik-b2b)" />
        <path d="M69 0V900" stroke="#102B55" strokeWidth="3" />
      </svg>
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
