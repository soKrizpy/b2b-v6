import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { resolvePublicSupabaseConfig, sanitizeEnvValue } from "@/lib/supabase/config";

const PROJECT_REF = "enfqoofluceqrlcjemfu";
const AUTH_COOKIE = `sb-${PROJECT_REF}-auth-token`;

function getPublicSupabaseConfig() {
  return resolvePublicSupabaseConfig({
    rawUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
    publishableKey:
      sanitizeEnvValue(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) ||
      sanitizeEnvValue(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
  });
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Login pages are public; do not make an Auth round-trip for them.
  if (
    pathname === "/admin/login" ||
    pathname === "/tutor/login" ||
    pathname === "/student/login"
  ) {
    return NextResponse.next();
  }

  // Avoid a network request for visitors who have no Supabase session cookie.
  const hasAuthCookie = request.cookies
    .getAll()
    .some(({ name }) => name === AUTH_COOKIE || name.startsWith(`${AUTH_COOKIE}.`));
  if (!hasAuthCookie) return NextResponse.next();

  const { url, publishableKey } = getPublicSupabaseConfig();
  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        // Update the request cookie jar so downstream Server Components see
        // the refreshed session during this same request.
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));

        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  // getUser validates the Auth identity and refreshes expiring sessions.
  // The page-level role guard still independently verifies the trusted DB role.
  await supabase.auth.getUser();

  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/tutor/:path*", "/student/:path*"],
};
