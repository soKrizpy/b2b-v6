import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  parseApprovedSupabaseUrl,
  sanitizeEnvValue,
  SupabaseConfigError,
} from "./config";

type SupabaseAdminEnvironment = {
  NEXT_PUBLIC_SUPABASE_URL?: string;
  SUPABASE_SECRET_KEY?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
};

/**
 * Creates a request-scoped, server-only client for explicitly privileged
 * operations. Never import this module from a Client Component or expose the
 * returned client to browser code.
 *
 * This factory intentionally does not cache a client across requests.
 */
export function createSupabaseAdminClient(
  env: SupabaseAdminEnvironment = process.env as SupabaseAdminEnvironment,
): SupabaseClient {
  const url = parseApprovedSupabaseUrl(
    env.NEXT_PUBLIC_SUPABASE_URL,
    "Supabase project URL is not configured.",
  );

  const secretKey = sanitizeEnvValue(env.SUPABASE_SECRET_KEY);
  const legacyServiceRoleKey = sanitizeEnvValue(env.SUPABASE_SERVICE_ROLE_KEY);

  if (secretKey && legacyServiceRoleKey) {
    throw new SupabaseConfigError(
      "Configure only one server-side Supabase key.",
      "AMBIGUOUS_SERVER_KEY",
    );
  }

  const key = secretKey || legacyServiceRoleKey;
  if (!key) {
    throw new SupabaseConfigError(
      "Server-side Supabase key is not configured.",
      "MISSING_CONFIG",
    );
  }

  return createClient(url.origin, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}
