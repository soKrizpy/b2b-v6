import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getTutorAssignmentWorkspace } from "@/lib/admin/tutor-assignments";
import AssignmentManager from "./assignment-manager";

export const dynamic = "force-dynamic";

export default async function AdminAssignmentsPage() {
  try {
    await requireAdmin();
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }
  const data = await getTutorAssignmentWorkspace();
  return (
    <main className="page admin-operations">
      <header className="admin-operations-header">
        <div>
          <p className="mpin-eyebrow">BITS2BYTES · OPERATIONS</p>
          <h1>Penugasan Tutor</h1>
          <p>Kelola Tutor utama setiap siswa. Satu siswa hanya dapat memiliki satu Tutor aktif pada satu waktu.</p>
        </div>
        <div className="admin-operations-actions">
          <Link className="mpin-button mpin-button-secondary" href="/admin/operations">Kembali ke Operasional</Link>
        </div>
      </header>
      <AssignmentManager {...data} />
    </main>
  );
}
