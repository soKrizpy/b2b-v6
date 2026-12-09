import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { resolvePublicSupabaseConfig, sanitizeEnvValue } from "./config";

/**
 * Creates a request-scoped SSR client for Route Handlers and Server Actions.
 * Session tokens are stored in Supabase SSR cookies, never returned in JSON.
 * Do not call this from Client Components or cache the result across requests.
 */
export async function createSupabaseServerClient() {
  const { url, publishableKey } = resolvePublicSupabaseConfig({
    rawUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
    publishableKey:
      sanitizeEnvValue(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) ||
      sanitizeEnvValue(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
  });

  const cookieStore = await cookies();

  return createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Components cannot write cookies. The protected-route
          // middleware refreshes Supabase sessions before page rendering.
          // Route Handlers and Server Actions can still persist cookie changes.
        }
      },
    },
  });
}
