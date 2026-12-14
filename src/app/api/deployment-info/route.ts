export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  if (process.env.VERCEL_ENV !== "preview") {
    return new Response(null, { status: 404 });
  }

  return Response.json(
    { commitSha: process.env.VERCEL_GIT_COMMIT_SHA ?? null },
    { headers: { "Cache-Control": "no-store, max-age=0" } },
  );
}
