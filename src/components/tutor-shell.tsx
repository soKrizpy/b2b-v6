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
    <div className="tutor-shell admin-shell" data-workspace-shell="tutor">
      <a className="v6-skip-link" href="#main-content">Lewati ke konten utama</a>
      <aside id="tutor-sidebar" className="tutor-sidebar admin-sidebar" aria-label="Navigasi Tutor">
        <SidebarCollapseToggle workspace="tutor" />
        <p className="admin-nav-label">AREA KERJA</p>
        <WorkspaceNav items={navigation} className="admin-sidebar-nav tutor-sidebar-nav" mobileAction={<SessionLogoutButton loginPath="/tutor/login" />} />
        <div className="tutor-sidebar-footer admin-sidebar-footer">
          <span>AKUN TUTOR</span>
          <SessionLogoutButton loginPath="/tutor/login" />
        </div>
      </aside>
      <div className="tutor-main-column">
        <header className="tutor-topbar admin-topbar">
          <div className="tutor-topbar-identity admin-topbar-identity">
            <Link className="tutor-brand admin-brand" href="/tutor" aria-label="bits2bytes">
              <img className="workspace-brand-logo workspace-brand-logo--light" src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
              <img className="workspace-brand-logo workspace-brand-logo--dark" src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
              <span><strong>bits<span className="site-brand-accent">2</span>bytes</strong></span>
            </Link>
            <span className="tutor-topbar-divider admin-topbar-divider" aria-hidden="true" />
            <strong className="tutor-topbar-title admin-topbar-title">Ruang Tutor</strong>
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
