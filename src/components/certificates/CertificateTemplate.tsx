import Image from "next/image";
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
  preview?: boolean;
};

const TIER_COPY: Record<CertificateTier, { label: string; title: string; description: string }> = {
  excellent: {
    label: "Unggul",
    title: "Sertifikat Penyelesaian Modul",
    description: "atas pencapaian luar biasa dalam menyelesaikan modul pembelajaran",
  },
  achievement: {
    label: "Berprestasi",
    title: "Sertifikat Penyelesaian Modul",
    description: "atas pencapaian dan ketekunan dalam menyelesaikan modul pembelajaran",
  },
  completion: {
    label: "Penyelesaian",
    title: "Sertifikat Keikutsertaan / Penyelesaian",
    description: "atas partisipasi aktif dan penyelesaian rangkaian kegiatan pembelajaran",
  },
  participant: {
    label: "Partisipasi",
    title: "Sertifikat Penyelesaian Modul",
    description: "atas partisipasi dalam rangkaian pembelajaran modul",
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
  preview = false,
}: CertificateTemplateProps) {
  const copy = TIER_COPY[tier];
  const showScore = issueSource === "assessment" && tier !== "completion" && typeof score === "number";

  return (
    <article className={styles.sheet} aria-label={`Sertifikat ${certificateNumber}`}>
      <div className={styles.frame} aria-hidden="true" />
      {preview ? <div className={styles.previewMark}>PRATINJAU · CONTOH</div> : null}

      <header className={styles.brand}>
        <span className={styles.brandMark}>b<span>2</span>b</span>
        <span className={styles.brandDivider} />
        <p>BITS2BYTES <span>·</span> SERTIFIKAT DIGITAL</p>
      </header>

      <section className={styles.content}>
        <p className={styles.kicker}>PENGHARGAAN PEMBELAJARAN</p>
        <h1 className={styles.title}>{copy.title}</h1>
        <p className={styles.intro}>Dengan bangga diberikan kepada</p>
        <h2 className={styles.recipient}>{recipientName}</h2>
        <p className={styles.description}>{copy.description}</p>
        <p className={styles.module}>{moduleTitle}</p>
        <div className={styles.achievement}>
          <span className={styles.tierLabel}>PREDIKAT</span>
          <strong className={styles.tier}>{copy.label}</strong>
          {showScore ? <span className={styles.score}>Nilai <strong>{score}/100</strong></span> : null}
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerMeta}>
          <p><span>Nomor sertifikat</span><strong>{certificateNumber}</strong></p>
          <p><span>Tanggal terbit</span><strong>{formatIssuedDate(issuedAt)}</strong></p>
        </div>
        <div className={styles.qrBlock}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={verificationQrDataUrl} alt="QR Code verifikasi sertifikat" />
          <span>Pindai untuk verifikasi</span>
        </div>
        <div className={styles.signature}>
          <span>Diterbitkan oleh</span>
          <strong>{issuerName?.trim() || "Admin Bits2Bytes"}</strong>
          <i />
          <small>Bits2Bytes · Tim Akademik</small>
        </div>
      </footer>
      <div className={styles.cornerAccent} aria-hidden="true" />
    </article>
  );
}
