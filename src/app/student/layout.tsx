import { redirect } from "next/navigation";
import StudentShell from "@/components/student-shell";
import { AuthorizationError, requireStudent } from "@/lib/auth/require-admin";

export const dynamic = "force-dynamic";

export default async function StudentLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  let authorized = false;
  try {
    await requireStudent();
    authorized = true;
  } catch (error) {
    if (!(error instanceof AuthorizationError)) {
      throw error;
    }
  }

  if (!authorized) {
    redirect("/akses-ditolak");
  }

  return <StudentShell>{children}</StudentShell>;
}
