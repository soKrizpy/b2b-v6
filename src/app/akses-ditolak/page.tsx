import { Card } from "@/components/ui";
import AccessDeniedActions from "./actions";

export default function AccessDeniedPage() {
  return (
    <div className="v6-scope">
      <a className="v6-skip-link" href="#main-content">
        Lewati ke konten utama
      </a>
      <main id="main-content" className="v6-auth-main v6-auth-main-single" tabIndex={-1}>
        <Card className="v6-auth-card" padding="lg" tone="encourage">
          <header className="v6-auth-header">
            <p className="v6-dev-eyebrow"><span className="site-wordmark">bits<span className="site-brand-accent">2</span>bytes</span> · AKSES DIBATASI</p>
            <h1>Akses Ditolak</h1>
            <p>Akun ini tidak punya akses ke halaman ini.</p>
          </header>
          <p className="v6-dev-muted" style={{ marginTop: "0.75rem" }}>
            Kamu bisa kembali ke beranda untuk masuk ke ruang belajarmu, atau keluar dan masuk dengan akun lain.
          </p>
          <AccessDeniedActions />
        </Card>
      </main>
    </div>
  );
}
