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
    <div className="student-shell" data-workspace-shell="student">
      <a className="v6-skip-link" href="#main-content">Lewati ke konten utama</a>
      <aside id="student-sidebar" className="student-sidebar" aria-label="Navigasi belajar">
        <Link className="student-brand student-sidebar-brand" href="/student" aria-label="bits2bytes">
          <img className="workspace-brand-logo workspace-brand-logo--light" src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
          <img className="workspace-brand-logo workspace-brand-logo--dark" src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
          
          <span className="student-brand-copy"><strong>bits<span className="student-brand-accent">2</span>bytes</strong></span>
        </Link>
        <SidebarCollapseToggle workspace="student" />
        <hr className="student-sidebar-brand-divider" aria-hidden="true" />
        <WorkspaceNav items={navigation} className="student-sidebar-nav" mobileAction={<StudentLogoutButton />} />
        <div className="student-sidebar-footer">
          <span>AKUN SISWA</span>
          <StudentLogoutButton />
        </div>
      </aside>
      <div className="student-main-column">
        <header className="student-topbar">
          <div className="student-topbar-identity">
            <Link className="student-brand student-mobile-brand" href="/student" aria-label="bits2bytes">
              <img className="workspace-brand-logo workspace-brand-logo--light" src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
              <img className="workspace-brand-logo workspace-brand-logo--dark" src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
              
              <span className="student-brand-copy"><strong>bits<span className="student-brand-accent">2</span>bytes</strong></span>
            </Link>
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
