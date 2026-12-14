import Link from "next/link";
import SessionLogoutButton from "@/components/session-logout-button";
import WorkspaceNav from "@/components/workspace-nav";
import ThemeSwitcher from "@/components/theme-switcher";

const navigation = [
  { href: "/tutor", label: "Beranda", description: "Ringkasan aktivitas" },
  { href: "/tutor/schedule", label: "Jadwal", description: "Semua kelas mendatang" },
  { href: "/tutor/reports", label: "Evaluasi & Penilaian", description: "Laporan sesi dan penilaian proyek" },
];

export default function TutorShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="tutor-shell">
      <a className="v6-skip-link" href="#main-content">Lewati ke konten utama</a>
      <aside className="tutor-sidebar" aria-label="Navigasi Tutor">
        <p className="tutor-nav-label">AREA KERJA</p>
        <WorkspaceNav items={navigation} className="tutor-sidebar-nav" mobileAction={<SessionLogoutButton loginPath="/tutor/login" />} />
        <div className="tutor-sidebar-footer">
          <span>AKUN TUTOR</span>
          <SessionLogoutButton loginPath="/tutor/login" />
        </div>
      </aside>
      <div className="tutor-main-column">
        <header className="tutor-topbar">
          <div className="tutor-topbar-identity">
            <Link className="tutor-brand" href="/tutor" prefetch aria-label="Bits2Bytes Ruang Tutor">
              <img src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
              <span className="tutor-brand-mark" aria-hidden="true">B2</span>
              <span><strong>Bits2Bytes</strong><small>RUANG TUTOR</small></span>
            </Link>
            <span className="tutor-topbar-divider" aria-hidden="true" />
            <strong className="tutor-topbar-title">Ruang Tutor</strong>
          </div>
          <div className="workspace-topbar-tools"><span>Ruang kerja pembelajaran</span><ThemeSwitcher /></div>
        </header>
        <div id="main-content" className="tutor-content" tabIndex={-1}>{children}</div>
      </div>
    </div>
  );
}
