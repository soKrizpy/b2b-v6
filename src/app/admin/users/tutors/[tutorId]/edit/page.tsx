import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getTutorAssignmentWorkspace } from "@/lib/admin/tutor-assignments";
import TutorEditor from "./tutor-editor";

export const dynamic = "force-dynamic";
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function AdminTutorEditPage({ params }: { params: Promise<{ tutorId: string }> }) {
  try { await requireAdmin(); } catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }
  const { tutorId } = await params;
  if (!UUID_PATTERN.test(tutorId)) notFound();
  const { tutors } = await getTutorAssignmentWorkspace();
  const tutor = tutors.find((item) => item.id === tutorId);
  if (!tutor) notFound();

  return <main className="page mpin-page">
    <Link className="mpin-back-link" href={`/admin/users/tutors/${encodeURIComponent(tutor.id)}`}>← Kembali ke detail Tutor</Link>
    <section className="mpin-card">
      <p className="mpin-eyebrow">BITS2BYTES · ADMIN · PENGGUNA</p>
      <h1>Edit Data Tutor</h1>
      <p className="mpin-description">Perbarui nama dan nomor WhatsApp. Email login ditampilkan sebagai informasi dan tidak diubah dari formulir ini.</p>
      <TutorEditor tutor={tutor} />
    </section>
  </main>;
}
