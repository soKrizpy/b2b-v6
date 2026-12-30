import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

/**
 * A request can race Supabase's background token refresh in another tab or
 * the route middleware. If the server rejects the first request as unauthenticated,
 * refresh the browser session once and replay the same idempotent-intent request.
 * The server still performs the authoritative Admin role check on every attempt.
 */
export async function fetchWithAdminSessionRecovery(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> {
  const response = await fetch(input, init);
  if (response.status !== 401) return response;

  try {
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase.auth.refreshSession();
    if (error || !data.session) return response;
    return await fetch(input, init);
  } catch {
    return response;
  }
}
