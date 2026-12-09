import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";

export const dynamic = "force-dynamic";

const areas = [
  {
    title: "Kelola Siswa",
    description: "Lihat daftar siswa, data profil, dan akses pengelolaan MPIN yang sudah tersedia.",
    href: "/admin/students",
    action: "Buka data siswa",
  },
  {
    title: "Kelola Tutor",
    description: "Lihat daftar Tutor, siswa binaan, dan riwayat penugasan.",
    href: "/admin/users/tutors",
    action: "Buka data Tutor",
  },
];

export default async function AdminUsersPage() {
  try {
    await requireAdmin();
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }

  return (
    <main className="page admin-operations">
      <header className="admin-operations-header">
        <div>
          <p className="mpin-eyebrow">BITS2BYTES · ADMIN</p>
          <h1>Pengguna</h1>
          <p>Kelola data Siswa dan Tutor dalam satu area kerja.</p>
        </div>
      </header>
      <section className="admin-operations-section" aria-labelledby="user-areas-heading">
        <div className="admin-operations-section-heading">
          <div><p className="mpin-eyebrow">MANAJEMEN AKUN</p><h2 id="user-areas-heading">Pilih kategori pengguna</h2></div>
        </div>
        <div className="admin-operations-module-list admin-operations-workspace-groups">
          {areas.map((area) => (
            <article className="admin-operations-module admin-operations-workspace-group" key={area.href}>
              <div><h3>{area.title}</h3><p>{area.description}</p></div>
              <Link className="admin-operations-workspace-link" href={area.href}>
                <span><strong>{area.action}</strong></span><span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
