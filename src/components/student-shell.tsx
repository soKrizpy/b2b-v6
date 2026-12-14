import Link from "next/link";
import StudentLogoutButton from "@/app/student/logout-button";
import WorkspaceNav from "@/components/workspace-nav";
import ThemeSwitcher from "@/components/theme-switcher";

const navigation = [
  { href: "/student", label: "Beranda", description: "Progres dan langkah berikutnya" },
  { href: "/student/lessons", label: "Peta Petualangan", description: "Jelajahi topik coding satu per satu" },
  { href: "/student/parent-hub", label: "Laporan Belajar", description: "Ringkasan progres dan hasil belajarmu" },
];

export default function StudentShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="student-shell">
      <a className="v6-skip-link" href="#main-content">Lewati ke konten utama</a>
      <aside className="student-sidebar" aria-label="Navigasi belajar">
        <Link className="student-brand student-sidebar-brand" href="/student" aria-label="Bits2Bytes">
          <img src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
          <span className="student-brand-mark" aria-hidden="true">B2</span>
          <span className="student-brand-copy"><strong>Bits2Bytes</strong></span>
        </Link>
        <WorkspaceNav items={navigation} className="student-sidebar-nav" mobileAction={<StudentLogoutButton />} />
        <div className="student-sidebar-footer">
          <span>AKUN SISWA</span>
          <StudentLogoutButton />
        </div>
      </aside>
      <div className="student-main-column">
        <header className="student-topbar">
          <div className="student-topbar-identity">
            <Link className="student-brand student-mobile-brand" href="/student" aria-label="Bits2Bytes">
              <img src="/logo/b2b-green-128.webp" width="32" height="32" alt="" decoding="async" aria-hidden="true" />
              <span className="student-brand-mark" aria-hidden="true">B2</span>
              <span className="student-brand-copy"><strong>Bits2Bytes</strong></span>
            </Link>
          </div>
          <div className="workspace-topbar-tools"><span>Belajar · Praktik · Berkarya</span><ThemeSwitcher /></div>
        </header>
        <div id="main-content" className="student-content" tabIndex={-1}>{children}</div>
      </div>
    </div>
  );
}
