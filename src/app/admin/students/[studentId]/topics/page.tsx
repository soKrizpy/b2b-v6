import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getAdminStudentEditor } from "@/lib/admin/student-editor";
import AdminStudentTopicReleases from "./topic-releases";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";

export const dynamic = "force-dynamic";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function AdminStudentTopicsPage({ params }: { params: Promise<{ studentId: string }> }) {
  try { await requireAdmin(); } catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }
  const { studentId } = await params;
  if (!UUID.test(studentId)) notFound();
  const student = await getAdminStudentEditor(studentId);
  if (!student) notFound();
  const activeModuleIds = student.modules.filter((module) => module.status === "active").map((module) => Number(module.id));
  const admin = createSupabaseAdminClient();
  const releaseTable = isOperationalLessonEngineEnabled() ? "lesson_engine_topic_release_events" : "stage3_test_topic_release_events";
  const [{ data: modules, error: moduleError }, { data: topics, error: topicError }, { data: releases, error: releaseError }] = await Promise.all([
    activeModuleIds.length ? admin.from("modules").select("id,title").in("id", activeModuleIds).eq("is_active", true) : Promise.resolve({ data: [], error: null }),
    activeModuleIds.length ? admin.from("topics").select("id,module_id,title,order_index").in("module_id", activeModuleIds).eq("status", "published").not("published_at", "is", null).order("order_index", { ascending: true }) : Promise.resolve({ data: [], error: null }),
    activeModuleIds.length ? admin.from(releaseTable).select("topic_id").eq("student_id", studentId).in("release_source", ["meeting", "admin_release"]) : Promise.resolve({ data: [], error: null }),
  ]);
  if (moduleError || topicError || releaseError) throw new Error("Unable to load student topic access.");
  const released = new Set((releases ?? []).map((row) => Number(row.topic_id)));
  const moduleTitles = new Map((modules ?? []).map((module) => [Number(module.id), String(module.title)]));
  const items = (topics ?? []).map((topic) => ({
    id: Number(topic.id), moduleTitle: moduleTitles.get(Number(topic.module_id)) ?? "Modul",
    title: String(topic.title), orderIndex: Number(topic.order_index), released: released.has(Number(topic.id)),
  }));
  return <main className="page mpin-page">
    <Link className="mpin-back-link" href={"/admin/students/" + encodeURIComponent(studentId) + "/edit"}>← Kembali ke data siswa</Link>
    <section className="mpin-card">
      <p className="mpin-eyebrow">BITS2BYTES · ADMIN · AKSES MATERI</p>
      <h1>Buka Topik Siswa</h1>
      <p className="mpin-description">Siswa: <strong>{student.fullName}</strong>. Admin dapat membuka topik terbit pada modul yang sedang aktif untuk siswa ini. Pembukaan akses tidak mengubah progres belajar.</p>
      {items.length ? <AdminStudentTopicReleases studentId={studentId} topics={items} /> : <p className="mpin-warning">Belum ada topik terbit pada modul aktif siswa ini.</p>}
    </section>
  </main>;
}
