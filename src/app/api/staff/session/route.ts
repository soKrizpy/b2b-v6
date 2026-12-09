import { NextResponse } from "next/server";
import { AuthorizationError, requireStaff } from "@/lib/auth/require-admin";
import { logPerf } from "@/lib/perf-log";

export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = performance.now();
  try {
    const authStartedAt = performance.now();
    const { user, profile } = await requireStaff();
    const authMs = performance.now() - authStartedAt;
    const totalMs = performance.now() - startedAt;
    logPerf("[b2b-perf]", {
      event: "staff_session_api",
      auth_and_profile_ms: Math.round(authMs),
      total_ms: Math.round(totalMs),
      role: profile.role,
    });
    const destination = profile.role === "admin" ? "/admin" : "/tutor";
    return NextResponse.json(
      { success: true, userId: user.id, role: profile.role, destination },
      {
        headers: {
          "Cache-Control": "private, no-store",
          "Server-Timing": `auth-profile;dur=${authMs.toFixed(1)}`,
        },
      },
    );
  } catch (error) {
    const totalMs = performance.now() - startedAt;
    logPerf("[b2b-perf]", {
      event: "staff_session_api",
      total_ms: Math.round(totalMs),
      outcome: error instanceof AuthorizationError ? "rejected" : "error",
    });
    if (error instanceof AuthorizationError) {
      return NextResponse.json(
        { error: "Akun ini tidak memiliki akses Tutor atau Admin." },
        { status: error.status, headers: { "Cache-Control": "private, no-store" } },
      );
    }
    return NextResponse.json(
      { error: "Otorisasi akun belum dapat diverifikasi." },
      { status: 503, headers: { "Cache-Control": "private, no-store" } },
    );
  }
}
