import Link from "next/link";

type AdminUsersTabsProps = {
  active: "students" | "tutors";
};

export default function AdminUsersTabs({ active }: AdminUsersTabsProps) {
  return (
    <nav className="admin-users-tabs" aria-label="Kategori pengguna">
      <Link
        href="/admin/students"
        className={active === "students" ? "is-active" : ""}
        aria-current={active === "students" ? "page" : undefined}
      >
        Siswa
      </Link>
      <Link
        href="/admin/users/tutors"
        className={active === "tutors" ? "is-active" : ""}
        aria-current={active === "tutors" ? "page" : undefined}
      >
        Tutor
      </Link>
    </nav>
  );
}
