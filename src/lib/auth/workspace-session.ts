import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

/**
 * Keeps the cookie-backed browser client mounted for the lifetime of a staff
 * workspace. Supabase JS runs its built-in autoRefreshToken process in a
 * foreground browser tab; the login form itself is transient and must not be
 * the only place that owns this client.
 */
export function subscribeToWorkspaceAuthSession(): {
  client: SupabaseClient;
  unsubscribe: () => void;
} {
  const client = createSupabaseBrowserClient();
  const {
    data: { subscription },
  } = client.auth.onAuthStateChange(() => {
    // Supabase JS owns refresh scheduling and cookie persistence.
  });

  return {
    client,
    unsubscribe: () => subscription.unsubscribe(),
  };
}
