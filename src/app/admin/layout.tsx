import { redirect } from "next/navigation";
import AdminShell from "@/components/admin-shell";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  let authorized = false;
  try {
    await requireAdmin();
    authorized = true;
  } catch (error) {
    if (!(error instanceof AuthorizationError)) {
      throw error;
    }
  }

  if (!authorized) {
    redirect("/akses-ditolak");
  }

  return <AdminShell>{children}</AdminShell>;
}
