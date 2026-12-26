import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getTutorAssignmentWorkspace } from "@/lib/admin/tutor-assignments";
import TutorPasswordControls from "./tutor-password-controls";
import AdminUsersTabs from "../admin-users-tabs";

export const dynamic = "force-dynamic";

export default async function AdminTutorsPage() {
  try {
    await requireAdmin();
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }

  const { tutors, assignments } = await getTutorAssignmentWorkspace();
  const tutorPasswordEnabled = process.env.TUTOR_PASSWORD_V1_ENABLED === "true";
  const activeByTutor = new Map<string, typeof assignments>();
  for (const assignment of assignments) {
    if (assignment.status !== "active") continue;
    const current = activeByTutor.get(assignment.tutorId) ?? [];
    current.push(assignment);
    activeByTutor.set(assignment.tutorId, current);
  }

  return (
    <main className="page admin-operations">
      <header className="admin-operations-header">
        <div>
          <p className="mpin-eyebrow">BITS2BYTES · PENGGUNA</p>
          <h1>Kelola Tutor</h1>
          <p>Daftar Tutor dan siswa yang sedang berada dalam penugasannya.</p>
        </div>
        <div className="admin-operations-actions">
          <Link className="mpin-button" href="/admin/users/tutors/new">+ Tambah Tutor</Link>
          <Link className="mpin-button mpin-button-secondary" href="/admin/users">Kembali ke Pengguna</Link>
          <Link className="mpin-button" href="/admin/operations/assignments">Kelola Penugasan</Link>
        </div>
      </header>
      <AdminUsersTabs active="tutors" />
      <section className="admin-operations-section" aria-labelledby="tutor-list-heading">
        <div className="admin-operations-section-heading">
          <div><p className="mpin-eyebrow">DAFTAR AKUN</p><h2 id="tutor-list-heading">{tutors.length} Tutor</h2></div>
        </div>
        {tutors.length === 0 ? (
          <div className="admin-operations-empty">Belum ada akun Tutor yang dapat ditampilkan.</div>
        ) : (
          <div className="admin-operations-module-list">
            {tutors.map((tutor) => {
              const students = activeByTutor.get(tutor.id) ?? [];
              return (
                <article className="admin-operations-module" key={tutor.id}>
                  <div>
                    <h3>{tutor.name}</h3>
                    {tutor.email ? <p>{tutor.email}</p> : null}
                    <div className="admin-operations-actions">
                      <Link className="mpin-button mpin-button-secondary" href={`/admin/users/tutors/${encodeURIComponent(tutor.id)}`}>Detail</Link>
                      <Link className="mpin-button mpin-button-secondary" href={`/admin/users/tutors/${encodeURIComponent(tutor.id)}/edit`}>Edit Data</Link>
                    </div>
                    {tutor.whatsapp ? <p>{tutor.whatsapp}</p> : null}
                    <p>{students.length} siswa dengan penugasan aktif</p>
                    {tutorPasswordEnabled ? <TutorPasswordControls tutorId={tutor.id} /> : <p className="mpin-description">Pengelolaan password Tutor belum tersedia. Hubungi pengembang untuk mengaktifkannya.</p>}
                    {students.length > 0 ? (
                      <ul>{students.map((item) => <li key={item.id}>{item.studentName}</li>)}</ul>
                    ) : <p>Belum memiliki penugasan aktif.</p>}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
      <p className="admin-operations-note">
        Catatan: sumber data saat ini masih memakai relasi Tutor–Siswa global (belum memiliki subject/mapel).
        Penugasan multi-mapel akan diaktifkan setelah migrasi subject-scoped dan rekonsiliasi schema.
      </p>
    </main>
  );
}
