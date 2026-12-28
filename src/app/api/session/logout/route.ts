import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const AUTH_COOKIE_NAME = "sb-enfqoofluceqrlcjemfu-auth-token";

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      Pragma: "no-cache",
    },
  });
}

function isMissingRefreshTokenError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "refresh_token_not_found"
  );
}

/**
 * Supabase SSR may store a session in multiple auth-token cookie chunks.
 * Remove only this project's auth-token cookie and its numbered chunks.
 */
async function clearStaleAuthCookies(response: NextResponse) {
  const cookieStore = await cookies();
  for (const { name } of cookieStore.getAll()) {
    if (name === AUTH_COOKIE_NAME || /^sb-enfqoofluceqrlcjemfu-auth-token\.\d+$/.test(name)) {
      response.cookies.set(name, "", { path: "/", maxAge: 0 });
    }
  }
}

/** Ends only the current browser session for Admin, Tutor, or Student. */
export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return json(403, { error: "Permintaan lintas situs ditolak." });
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) {
      // The refresh token is already absent/invalid, so there is no live
      // refresh session to revoke. Clear its stale local cookie and finish
      // logout instead of trapping the user on a protected page.
      if (isMissingRefreshTokenError(error)) {
        const response = json(200, { success: true });
        await clearStaleAuthCookies(response);
        return response;
      }
      return json(503, { error: "Sesi belum dapat diakhiri. Silakan coba lagi." });
    }
    return json(200, { success: true });
  } catch {
    return json(503, { error: "Layanan logout sementara tidak tersedia." });
  }
}
