import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getTutorAssignmentWorkspace } from "@/lib/admin/tutor-assignments";

export const dynamic = "force-dynamic";
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function AdminTutorDetailPage({ params }: { params: Promise<{ tutorId: string }> }) {
  try { await requireAdmin(); } catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }
  const { tutorId } = await params;
  if (!UUID_PATTERN.test(tutorId)) notFound();
  const { tutors, assignments } = await getTutorAssignmentWorkspace();
  const tutor = tutors.find((item) => item.id === tutorId);
  if (!tutor) notFound();
  const tutorAssignments = assignments.filter((item) => item.tutorId === tutorId);
  const activeCount = tutorAssignments.filter((item) => item.status === "active").length;

  return <main className="page mpin-page">
    <Link className="mpin-back-link" href="/admin/users/tutors">← Kembali ke daftar Tutor</Link>
    <section className="mpin-card">
      <p className="mpin-eyebrow">BITS2BYTES · ADMIN · PENGGUNA</p>
      <h1>Detail Tutor</h1>
      <p className="mpin-description">Informasi akun dan riwayat penugasan Tutor.</p>
      <div className="mpin-form">
        <h2>{tutor.name}</h2>
        <p><strong>Email login</strong><br />{tutor.email || "Belum tersedia"}</p>
        <p><strong>WhatsApp</strong><br />{tutor.whatsapp || "Belum diisi"}</p>
        <p><strong>Penugasan aktif</strong><br />{activeCount} siswa</p>
        <div className="admin-operations-actions">
          <Link className="mpin-button" href={`/admin/users/tutors/${encodeURIComponent(tutor.id)}/edit`}>Edit Data Tutor</Link>
          <Link className="mpin-button mpin-button-secondary" href="/admin/operations/assignments">Kelola Penugasan</Link>
        </div>
      </div>
      <section className="mpin-form">
        <h2>Daftar penugasan siswa</h2>
        {tutorAssignments.length === 0 ? <p className="mpin-description">Tutor ini belum memiliki riwayat penugasan.</p> : <div className="admin-operations-module-list">
          {tutorAssignments.map((item) => <article className="admin-operations-module" key={item.id}>
            <div><h3>{item.studentName}</h3>
              <p>{item.status === "active" ? "Aktif" : "Tidak aktif"}</p>
              <p className="mpin-description">Mulai: {new Date(item.createdAt).toLocaleDateString("id-ID")}{item.endedAt ? ` · Berakhir: ${new Date(item.endedAt).toLocaleDateString("id-ID")}` : ""}</p>
            </div>
          </article>)}
        </div>}
      </section>
    </section>
  </main>;
}
