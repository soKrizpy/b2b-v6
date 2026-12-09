import { NextResponse } from "next/server";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      Pragma: "no-cache",
    },
  });
}

/** Revokes only the current browser session for Admin, Tutor, or Student. */
export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return json(403, { error: "Permintaan lintas situs ditolak." });
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) {
      return json(503, { error: "Sesi belum dapat diakhiri. Silakan coba lagi." });
    }
    return json(200, { success: true });
  } catch {
    return json(503, { error: "Layanan logout sementara tidak tersedia." });
  }
}
