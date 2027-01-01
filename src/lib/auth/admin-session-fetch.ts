import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

let refreshInFlight: Promise<boolean> | null = null;

async function refreshAdminSessionOnce(): Promise<boolean> {
  if (!refreshInFlight) {
    refreshInFlight = (async () => {
      try {
        const supabase = createSupabaseBrowserClient();
        const { data, error } = await supabase.auth.refreshSession();
        return !error && Boolean(data.session);
      } catch {
        return false;
      }
    })();
  }

  const currentRefresh = refreshInFlight;
  try {
    return await currentRefresh;
  } finally {
    if (refreshInFlight === currentRefresh) refreshInFlight = null;
  }
}

/**
 * Retry a cookie-authenticated Admin request once after a 401. Concurrent
 * requests share one refresh attempt; 403 and all other responses are returned
 * untouched. Supabase's browser client owns cross-tab session propagation.
 */
export async function fetchWithAdminSessionRecovery(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> {
  const firstInput = input instanceof Request ? input.clone() : input;
  const response = await fetch(firstInput, init);
  if (response.status !== 401) return response;

  const refreshed = await refreshAdminSessionOnce();
  if (!refreshed) return response;

  const retryInput = input instanceof Request ? input.clone() : input;
  return fetch(retryInput, init);
}
