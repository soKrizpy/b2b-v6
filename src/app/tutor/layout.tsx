import { redirect } from "next/navigation";
import TutorShell from "@/components/tutor-shell";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";

export const dynamic = "force-dynamic";

export default async function TutorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  let authorized = false;
  try {
    await requireTeacher();
    authorized = true;
  } catch (error) {
    if (!(error instanceof AuthorizationError)) {
      throw error;
    }
  }

  if (!authorized) {
    redirect("/akses-ditolak");
  }

  return <TutorShell>{children}</TutorShell>;
}
