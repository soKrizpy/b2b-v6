import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import MpinManager from "./mpin-manager";

export const dynamic = "force-dynamic";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function AdminStudentMpinPage({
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

  const hasServerKey = Boolean(
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY,
  );
  const mpinV5Ready =
    process.env.MPIN_V5_ADMIN_ENABLED === "true" &&
    Boolean(process.env.MPIN_KEK_ACTIVE_KEY_ID) &&
    Boolean(process.env.MPIN_KEK_KEYRING) &&
    hasServerKey;

  return (
    <main className="page mpin-page">
      <Link className="mpin-back-link" href="/admin/students">← Kembali ke daftar siswa</Link>
      <section className="mpin-card">
        <p className="mpin-eyebrow">BITS2BYTES · ADMIN</p>
        <h1>Pengelolaan MPIN Siswa</h1>
        <p className="mpin-description">
          MPIN v5 menggunakan enkripsi AES-256-GCM. Admin dapat menampilkan MPIN yang
          sudah terdaftar atau menggantinya. Nilai plaintext tidak disimpan di database.
        </p>
        <div className="mpin-student-id">
          <span>ID siswa</span>
          <code>{studentId}</code>
        </div>
        <MpinManager studentId={studentId} enabled={mpinV5Ready} />
        <p className="mpin-warning">
          Fitur tetap terkunci sampai konfigurasi kunci server, backup terenkripsi,
          dan prosedur pemulihan telah diverifikasi.
        </p>
      </section>
    </main>
  );
}
