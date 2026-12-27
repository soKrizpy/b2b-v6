import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";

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
  redirect(`/admin/students/${encodeURIComponent(studentId)}/edit`);
}
