import { NextResponse } from "next/server";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { user } = await requireTeacher();
    return NextResponse.json({ success: true, userId: user.id }, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return NextResponse.json({ error: "Akun ini tidak memiliki akses Tutor." }, {
        status: error.status, headers: { "Cache-Control": "private, no-store" },
      });
    }
    return NextResponse.json({ error: "Otorisasi Tutor tidak dapat diverifikasi." }, {
      status: 503, headers: { "Cache-Control": "private, no-store" },
    });
  }
}
