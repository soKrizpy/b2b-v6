import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getAdminStudentEditor } from "@/lib/admin/student-editor";
import StudentEditor from "./student-editor";

export const dynamic = "force-dynamic";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function AdminStudentEditPage({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  try {
    await requireAdmin();
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }

  const { studentId } = await params;
  if (!UUID_PATTERN.test(studentId)) notFound();
  const student = await getAdminStudentEditor(studentId);
  if (!student) notFound();

  return (
    <main className="page mpin-page">
      <Link className="mpin-back-link" href="/admin/students">← Kembali ke daftar siswa</Link>
      <section className="mpin-card">
        <p className="mpin-eyebrow">BITS2BYTES · ADMIN · PENGGUNA</p>
        <h1>Edit Data Siswa</h1>
        <p className="mpin-description">Ubah informasi siswa dan kelola daftar modul enrollment. Setiap modul dapat diaktifkan atau di-pause secara terpisah tanpa mengubah status modul lainnya.</p>
        <StudentEditor student={student} />
      </section>
    </main>
  );
}
