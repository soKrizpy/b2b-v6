import { Card } from "@/components/ui";
import ThemeSwitcher from "@/components/theme-switcher";
import AccessDeniedActions from "./actions";

export default function AccessDeniedPage() {
  return (
    <div className="v6-scope">
      <a className="v6-skip-link" href="#main-content">
        Lewati ke konten utama
      </a>
      <main id="main-content" className="v6-auth-main v6-auth-main-single" tabIndex={-1}>
        <div className="v6-auth-brandbar">
          <a className="v6-auth-brand" href="/" aria-label="bits2bytes">
            <img className="v6-auth-brand-mark--light" src="/logo/b2b-green-128.webp" width="36" height="36" alt="" decoding="async" />
            <img className="v6-auth-brand-mark--dark" src="/logo/b2b-white-128.webp" width="36" height="36" alt="" decoding="async" />
            <strong>bits<span className="site-brand-accent">2</span>bytes</strong>
          </a>
          <ThemeSwitcher />
        </div>
        <Card className="v6-auth-card v6-denied-card" padding="lg" className="v6-denied-card v6-card--danger">
          <svg
            className="v6-denied-badge-svg"
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 68 68"
            fill="none"
          >
            <circle cx="34" cy="34" r="30" fill="var(--v6-color-danger-soft, #FEF2F2)" stroke="var(--v6-color-danger-border, #FECACA)" strokeWidth="2" />
            <polygon points="34,14 52,22 50,38 34,54 18,38 16,22" fill="var(--v6-color-danger, #B91C1C)" opacity="0.2" />
            <path d="M34 15L50 22V35C50 44 43 50.5 34 54C25 50.5 18 44 18 35V22L34 15Z" fill="var(--v6-color-surface, #FFFFFF)" stroke="var(--v6-color-danger-text, #B91C1C)" strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="34" cy="34" r="7" fill="var(--v6-color-encourage-soft, #FEF3C7)" stroke="var(--v6-color-encourage-text, #92400E)" strokeWidth="2.2" />
            <path d="M34 23V27M34 41V45M23 34H27M41 34H45" stroke="var(--v6-color-encourage-text, #92400E)" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <header className="v6-auth-header">
            <p className="v6-dev-eyebrow"><span className="site-wordmark">bits<span className="site-brand-accent">2</span>bytes</span> · AKSES DIBATASI</p>
            <h1>Akses Ditolak</h1>
            <p>Akun ini tidak punya akses ke halaman ini.</p>
          </header>
          <p className="v6-dev-muted" style={{ marginTop: "0.25rem" }}>
            Kamu bisa kembali ke beranda untuk masuk ke ruang belajarmu, atau keluar dan masuk dengan akun lain.
          </p>
          <AccessDeniedActions />
        </Card>
      </main>
    </div>
  );
}
