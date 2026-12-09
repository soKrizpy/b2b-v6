export function isSameOriginRequest(request: Request): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") return false;

  // These endpoints are browser-initiated state-changing requests. Requiring
  // an explicit Origin prevents requests with stripped/missing metadata from
  // bypassing the CSRF boundary. Server-to-server callers must use a separate
  // authenticated endpoint rather than relying on an absent Origin header.
  const origin = request.headers.get("origin");
  if (!origin) return false;

  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}
