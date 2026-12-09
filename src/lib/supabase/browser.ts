import { createBrowserClient } from "@supabase/ssr";
import { resolvePublicSupabaseConfig, sanitizeEnvValue } from "./config";

export function createSupabaseBrowserClient() {
  const { url, publishableKey } = resolvePublicSupabaseConfig({
    rawUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
    publishableKey:
      sanitizeEnvValue(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) ||
      sanitizeEnvValue(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
  });

  return createBrowserClient(url, publishableKey);
}
