import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { user } = await requireAdmin();
    return NextResponse.json(
      { success: true, userId: user.id },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return NextResponse.json(
        { error: "Akun ini tidak memiliki akses Admin." },
        { status: error.status, headers: { "Cache-Control": "private, no-store" } },
      );
    }
    return NextResponse.json(
      { error: "Otorisasi Admin tidak dapat diverifikasi." },
      { status: 503, headers: { "Cache-Control": "private, no-store" } },
    );
  }
}
