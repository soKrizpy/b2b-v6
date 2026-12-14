import Link from "next/link";
import SessionLogoutButton from "@/components/session-logout-button";
import WorkspaceNav from "@/components/workspace-nav";
import ThemeSwitcher from "@/components/theme-switcher";

const navigation = [
  { href: "/admin", label: "Beranda", description: "Ringkasan aktivitas" },
  { href: "/admin/users", label: "Pengguna", description: "Kelola siswa & tutor" },
  { href: "/admin/schedule", label: "Jadwal", description: "Kalender & sesi kelas" },
  { href: "/admin/lessons", label: "Materi & Proyek", description: "Kurikulum pembelajaran" },
  { href: "/admin/operations", label: "Operasional", description: "Sesi, tagihan & laporan" },
];

export default function AdminShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="admin-shell">
      <a className="v6-skip-link" href="#main-content">Lewati ke konten utama</a>
      <aside className="admin-sidebar" aria-label="Navigasi Admin">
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
            <Link className="admin-brand" href="/admin" aria-label="Bits2Bytes Ruang Admin">
              <img src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
              <span className="admin-brand-mark" aria-hidden="true">B2</span>
              <span><strong>Bits2Bytes</strong><small>RUANG ADMIN</small></span>
            </Link>
            <span className="admin-topbar-divider" aria-hidden="true" />
            <strong className="admin-topbar-title">Ruang Admin</strong>
          </div>
          <div className="workspace-topbar-tools"><span className="admin-topbar-status"><i aria-hidden="true" /> Sistem operasional</span><ThemeSwitcher /></div>
        </header>
        <div id="main-content" className="admin-content" tabIndex={-1}>{children}</div>
      </div>
    </div>
  );
}
