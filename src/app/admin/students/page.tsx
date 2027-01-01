import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import {
  ADMIN_STUDENTS_MAX_PAGE_SIZE,
  listAdminStudentsPage,
  type AdminStudentsPageResult,
} from "@/lib/admin/list-students";
import PerformanceProbe from "@/components/performance-probe";
import { logPerf } from "@/lib/perf-log";
import AdminStudentMpinReveal from "./admin-student-mpin-reveal";
import AdminUsersTabs from "../users/admin-users-tabs";

export const dynamic = "force-dynamic";

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  if (!raw || !/^\d+$/.test(raw)) return fallback;
  const parsed = Number(raw);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function formatGradeLevel(value: string): string {
  const normalized = value.trim().replace(/^(?:kelas\s+)+/i, "").trim();
  return normalized ? `Kelas ${normalized}` : "Kelas belum diatur";
}

function buildPageHref(page: number, pageSize: number, search: string): string {
  const params = new URLSearchParams();
  params.set("page", String(page));
  if (pageSize !== ADMIN_STUDENTS_MAX_PAGE_SIZE) params.set("pageSize", String(pageSize));
  if (search) params.set("q", search);
  return `/admin/students?${params.toString()}`;
}

export default async function AdminStudentsPage({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string; pageSize?: string; q?: string }>;
}) {
  const renderStartedAt = performance.now();
  const authStartedAt = performance.now();
  try {
    await requireAdmin();
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }
  const authMs = performance.now() - authStartedAt;

  const params = await searchParams;
  const requestedPage = parsePositiveInt(params?.page, 1);
  const requestedPageSize = Math.min(
    ADMIN_STUDENTS_MAX_PAGE_SIZE,
    parsePositiveInt(params?.pageSize, ADMIN_STUDENTS_MAX_PAGE_SIZE),
  );
  const search = typeof params?.q === "string" ? params.q.trim().slice(0, 80) : "";

  let result: AdminStudentsPageResult = {
    students: [],
    total: 0,
    page: 1,
    pageSize: requestedPageSize,
    totalPages: 1,
  };
  let loadError = false;
  const dataStartedAt = performance.now();
  try {
    result = await listAdminStudentsPage({
      page: requestedPage,
      pageSize: requestedPageSize,
      search,
    });
  } catch {
    loadError = true;
  }
  const dataMs = performance.now() - dataStartedAt;
  logPerf("[b2b-perf]", {
    event: "admin_dashboard_server",
    auth_ms: Math.round(authMs),
    student_list_ms: Math.round(dataMs),
    total_server_ms: Math.round(performance.now() - renderStartedAt),
    student_count: result.students.length,
    total_students: result.total,
    page: result.page,
    data_error: loadError,
  });

  const { students, total, page, pageSize, totalPages } = result;

  return (
    <>
      <PerformanceProbe page="admin" />
      <main className="page admin-students-page">
        <header className="admin-students-header">
          <div>
            <p className="mpin-eyebrow">BITS2BYTES · ADMIN</p>
            <h1>Kelola Siswa</h1>
            <p>Daftar siswa aktif (maksimal {ADMIN_STUDENTS_MAX_PAGE_SIZE} siswa per halaman). Admin dapat menampilkan MPIN lengkap untuk akun yang datanya masih dapat dipulihkan.</p>
          </div>
          <div className="admin-operations-actions"><Link className="mpin-button admin-students-add" href="/admin/students/new">+ Tambah Siswa</Link><span className="admin-students-count">
            {loadError ? "Data tidak tersedia" : `${total.toLocaleString("id-ID")} siswa · Hal ${page}/${totalPages}`}
          </span></div>
        </header>

        <AdminUsersTabs active="students" />

        <form method="get" action="/admin/students" className="admin-tariff-form" style={{ marginBottom: 16 }}>
          <label htmlFor="student-search">Cari nama siswa</label>
          <input
            id="student-search"
            name="q"
            type="search"
            defaultValue={search}
            placeholder="Ketik nama siswa..."
          />
          <button type="submit" className="mpin-button mpin-button-secondary">Cari</button>
          {search ? <Link href="/admin/students" className="mpin-button mpin-button-secondary">Atur Ulang</Link> : null}
        </form>

        {loadError ? (
          <p className="mpin-error" role="alert">Data siswa belum dapat dimuat. Periksa layanan Admin dan coba lagi.</p>
        ) : students.length === 0 ? (
          <p className="admin-students-empty">
            {search ? "Tidak ada siswa yang cocok dengan pencarian tersebut." : "Belum ada data siswa yang dapat ditampilkan."}
          </p>
        ) : (
          <>
            <div className="admin-students-table" role="table" aria-label="Daftar siswa">
              <div className="admin-students-table-head" role="row">
                <span role="columnheader">Siswa</span>
                <span role="columnheader">Kontak & kelas</span>
                <span role="columnheader">Modul aktif</span>
                <span role="columnheader">MPIN</span>
                <span role="columnheader">Aksi</span>
              </div>
              <ul className="admin-students-list" role="rowgroup">
                {students.map((student) => (
                  <li key={student.id} className="admin-student-row" role="row">
                    <div className="admin-student-info" role="cell">
                      <strong>{student.displayName}</strong>
                    </div>
                    <div className="admin-student-contact" role="cell">
                      {student.whatsapp ? <span>{student.whatsapp}</span> : <span className="admin-student-muted">Nomor belum tersedia</span>}
                      {student.gradeLevel ? <small>{formatGradeLevel(student.gradeLevel)}</small> : <small className="admin-student-muted">Kelas belum diatur</small>}
                    </div>
                    <div className="admin-student-contact" role="cell">
                      {student.activeModuleTitle ? <span>{student.activeModuleTitle}</span> : <span className="admin-student-muted">Belum ada modul aktif</span>}
                    </div>
                    <div className="admin-student-mpin-cell" role="cell">
                      <AdminStudentMpinReveal studentId={student.id} />
                    </div>
                    <div className="admin-student-actions" role="cell">
                      <Link className="admin-student-action mpin-button mpin-button-secondary" href={"/admin/students/" + encodeURIComponent(student.id) + "/edit"}>Detail Siswa</Link>
                      <Link className="admin-student-action mpin-button mpin-button-secondary" href={"/admin/students/" + encodeURIComponent(student.id) + "/topics"}>Buka Topik</Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {totalPages > 1 ? (
              <nav className="admin-operations-actions" aria-label="Paginasi daftar siswa" style={{ marginTop: 18, justifyContent: "space-between", alignItems: "center" }}>
                <span>Menampilkan {students.length} dari {total.toLocaleString("id-ID")} siswa (Halaman {page} dari {totalPages})</span>
                <div className="admin-operations-actions">
                  {page > 1 ? (
                    <Link className="mpin-button mpin-button-secondary" href={buildPageHref(page - 1, pageSize, search)}>
                      ← Sebelumnya
                    </Link>
                  ) : null}
                  {page < totalPages ? (
                    <Link className="mpin-button mpin-button-secondary" href={buildPageHref(page + 1, pageSize, search)}>
                      Berikutnya →
                    </Link>
                  ) : null}
                </div>
              </nav>
            ) : null}
          </>
        )}
        <p className="mpin-description">
          MPIN hanya ditampilkan setelah Admin memilih Tampilkan MPIN, hanya di halaman ini, dan otomatis disembunyikan setelah 15 detik. MPIN lama yang hanya tersimpan sebagai hash tidak dapat dipulihkan.
        </p>
      </main>
    </>
  );
}
