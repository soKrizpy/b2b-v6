import Link from "next/link";
import SessionLogoutButton from "@/components/session-logout-button";
import WorkspaceNav from "@/components/workspace-nav";
import ThemeSwitcher from "@/components/theme-switcher";
import SidebarCollapseToggle from "@/components/sidebar-collapse-toggle";

const navigation = [
  { href: "/tutor", label: "Beranda", description: "Ringkasan aktivitas" },
  { href: "/tutor/schedule", label: "Jadwal", description: "Semua kelas mendatang" },
  { href: "/tutor/reports", label: "Evaluasi & Penilaian", description: "Laporan sesi dan penilaian proyek" },
];

export default function TutorShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="tutor-shell" data-workspace-shell="tutor">
      <a className="v6-skip-link" href="#main-content">Lewati ke konten utama</a>
      <aside id="tutor-sidebar" className="tutor-sidebar" aria-label="Navigasi Tutor">
        <SidebarCollapseToggle workspace="tutor" />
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
            <Link className="tutor-brand" href="/tutor" prefetch aria-label="bits2bytes Ruang Tutor">
              <img className="workspace-brand-logo workspace-brand-logo--light" src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
              <img className="workspace-brand-logo workspace-brand-logo--dark" src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
              
              <span><strong>bits<span className="site-brand-accent">2</span>bytes</strong><small>RUANG TUTOR</small></span>
            </Link>
            <span className="tutor-topbar-divider" aria-hidden="true" />
            <strong className="tutor-topbar-title">Ruang Tutor</strong>
          </div>
          <div className="workspace-topbar-tools">
            <span>Belajar · Praktik · Berkarya</span>
            <ThemeSwitcher />
          </div>
        </header>
        <div id="main-content" className="tutor-content" tabIndex={-1}>{children}</div>
      </div>
    </div>
  );
}
