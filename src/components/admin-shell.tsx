import Link from "next/link";
import SessionLogoutButton from "@/components/session-logout-button";
import WorkspaceNav from "@/components/workspace-nav";
import ThemeSwitcher from "@/components/theme-switcher";
import SidebarCollapseToggle from "@/components/sidebar-collapse-toggle";

const navigation = [
  { href: "/admin", label: "Beranda", description: "Ringkasan aktivitas" },
  { href: "/admin/users", label: "Pengguna", description: "Kelola siswa & tutor" },
  { href: "/admin/schedule", label: "Jadwal", description: "Kalender & sesi kelas" },
  { href: "/admin/lessons", label: "Materi & Proyek", description: "Kurikulum pembelajaran" },
  { href: "/admin/operations", label: "Operasional", description: "Sesi, tagihan & laporan" },
];

export default function AdminShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="admin-shell" data-workspace-shell="admin">
      <a className="v6-skip-link" href="#main-content">Lewati ke konten utama</a>
      <aside id="admin-sidebar" className="admin-sidebar" aria-label="Navigasi Admin">
        <SidebarCollapseToggle workspace="admin" />
        <p className="admin-nav-label">AREA KERJA</p>
        <WorkspaceNav items={navigation} className="admin-sidebar-nav" mobileAction={<SessionLogoutButton loginPath="/admin/login" />} />
        <div className="admin-sidebar-footer">
          <span>ADMINISTRATOR</span>
          <SessionLogoutButton loginPath="/admin/login" />
        </div>
      </aside>
      <div className="admin-main-column">
        <header className="admin-topbar">
          <div className="admin-topbar-identity">
            <Link className="admin-brand" href="/admin" aria-label="bits2bytes Ruang Admin">
              <img className="workspace-brand-logo workspace-brand-logo--light" src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
              <img className="workspace-brand-logo workspace-brand-logo--dark" src="/logo/b2b-white-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
              
              <span><strong>bits<span className="site-brand-accent">2</span>bytes</strong><small>RUANG ADMIN</small></span>
            </Link>
            <ThemeSwitcher />
            <span className="admin-topbar-divider" aria-hidden="true" />
            <strong className="admin-topbar-title">Ruang Admin</strong>
          </div>
          <div className="workspace-topbar-tools"><span className="admin-topbar-status"><i aria-hidden="true" /> Sistem operasional</span></div>
        </header>
        <div id="main-content" className="admin-content" tabIndex={-1}>{children}</div>
      </div>
    </div>
  );
}
