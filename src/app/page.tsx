import { redirect } from "next/navigation";
import { AuthorizationError, requireStaff, requireStudent } from "@/lib/auth/require-admin";
import { SupabaseConfigError } from "@/lib/supabase/config";
import LoginTabs from "./login-tabs";

export const dynamic = "force-dynamic";

function describeSupabaseConfigError(error: SupabaseConfigError): string {
  console.error(`[login] Supabase config error ${error.code}: ${technicalConfigDetail(error)}`);
  return "Layanan belum siap digunakan. Silakan hubungi admin.";
}

function technicalConfigDetail(error: SupabaseConfigError): string {
  switch (error.code) {
    case "INVALID_URL":
      return "Format NEXT_PUBLIC_SUPABASE_URL belum valid. Gunakan https://enfqoofluceqrlcjemfu.supabase.co tanpa spasi atau tanda kutip.";
    case "UNAPPROVED_PROJECT":
      return "NEXT_PUBLIC_SUPABASE_URL tidak sesuai dengan proyek Bits2Bytes yang disetujui.";
    case "MISSING_CONFIG":
    default:
      return "Koneksi Supabase belum dikonfigurasi. Tambahkan NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY (atau NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) pada pengaturan environment.";
  }
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  let destination: "/admin" | "/tutor" | "/student" | "/akses-ditolak" | null = null;
  let configWarning: string | undefined;

  try {
    const { profile } = await requireStaff();
    destination = profile.role === "admin" ? "/admin" : "/tutor";
  } catch (error) {
    if (error instanceof SupabaseConfigError) {
      configWarning = describeSupabaseConfigError(error);
    } else if (!(error instanceof AuthorizationError)) {
      throw error;
    } else if (error.status === 403) {
      try {
        await requireStudent();
        destination = "/student";
      } catch (studentError) {
        if (studentError instanceof SupabaseConfigError) {
          configWarning = describeSupabaseConfigError(studentError);
        } else if (!(studentError instanceof AuthorizationError)) {
          throw studentError;
        } else if (studentError.status === 403) {
          destination = "/akses-ditolak";
        }
      }
    }
  }

  if (destination) {
    redirect(destination);
  }

  const params = await searchParams;
  const initialTab = params.tab === "staff" ? "staff" : "student";
  return <LoginTabs initialTab={initialTab} configWarning={configWarning} />;
}
