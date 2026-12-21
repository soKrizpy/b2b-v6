import Link from "next/link";
import StudentLogoutButton from "@/app/student/logout-button";
import WorkspaceNav from "@/components/workspace-nav";
import ThemeSwitcher from "@/components/theme-switcher";
import SidebarCollapseToggle from "@/components/sidebar-collapse-toggle";

const navigation = [
  { href: "/student", label: "Beranda", description: "Progres dan langkah berikutnya" },
  { href: "/student/lessons", label: "Peta Petualangan", description: "Jelajahi topik coding satu per satu" },
  { href: "/student/parent-hub", label: "Laporan Belajar", description: "Ringkasan progres dan hasil belajarmu" },
];

export default function StudentShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="student-shell admin-shell" data-workspace-shell="student">
      <a className="v6-skip-link" href="#main-content">Lewati ke konten utama</a>
      <aside id="student-sidebar" className="student-sidebar admin-sidebar" aria-label="Navigasi belajar">
        <SidebarCollapseToggle workspace="student" />
        <p className="admin-nav-label">AREA BELAJAR</p>
        <WorkspaceNav items={navigation} className="admin-sidebar-nav student-sidebar-nav" mobileAction={<StudentLogoutButton />} />
        <div className="student-sidebar-footer admin-sidebar-footer">
          <span>AKUN SISWA</span>
          <StudentLogoutButton />
        </div>
      </aside>
      <div className="student-main-column">
        <header className="student-topbar admin-topbar">
          <div className="student-topbar-identity admin-topbar-identity">
            <Link className="student-brand admin-brand" href="/student" aria-label="bits2bytes">
              <img className="workspace-brand-logo workspace-brand-logo--light" src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
              <img className="workspace-brand-logo workspace-brand-logo--dark" src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
              <span className="student-brand-copy"><strong>bits<span className="student-brand-accent">2</span>bytes</strong></span>
            </Link>
            <span className="student-topbar-divider admin-topbar-divider" aria-hidden="true" />
            <strong className="student-topbar-title admin-topbar-title">Ruang Belajar</strong>
          </div>
          <div className="workspace-topbar-tools">
            <span>Belajar · Praktik · Berkarya</span>
            <ThemeSwitcher />
          </div>
        </header>
        <div id="main-content" className="student-content" tabIndex={-1}>{children}</div>
      </div>
    </div>
  );
}
