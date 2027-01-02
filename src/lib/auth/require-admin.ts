import "server-only";

import type { User } from "@supabase/supabase-js";
import { cache } from "react";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export class AuthorizationError extends Error {
  constructor(message: string, public readonly status: 401 | 403) {
    super(message);
    this.name = "AuthorizationError";
  }
}

export type VerifiedProfile = {
  role: "admin" | "teacher" | "student";
  full_name: string | null;
};

/**
 * Revalidates the Auth identity and reads the caller's own profile through
 * the authenticated SSR client. The existing profiles_self_select RLS policy
 * permits this without a service-role key or a database change.
 */
type SessionClient = Awaited<ReturnType<typeof createSupabaseServerClient>>;

type AuthErrorDetails = { status?: unknown; code?: unknown; name?: unknown; };

function isDefinitiveAuthFailure(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const details = error as AuthErrorDetails;
  const status = typeof details.status === "number" ? details.status
    : typeof details.status === "string" ? Number(details.status) : undefined;
  const code = typeof details.code === "string" ? details.code.toLowerCase() : "";
  return status === 400 || status === 401 ||
    details.name === "AuthSessionMissingError" || [
      "session_not_found", "refresh_token_not_found", "invalid_jwt",
    ].includes(code);
}

/** React.cache is request-scoped: layout + page share one verified role read. */
const requireRoleForRequest = cache(async (
  requiredRole: "admin" | "teacher" | "student",
  existingSessionClient?: SessionClient,
): Promise<{ user: User; profile: VerifiedProfile }> => {
  const sessionClient = existingSessionClient ?? await createSupabaseServerClient();
  const { data: { user }, error: userError } = await sessionClient.auth.getUser();

  if (!userError && !user) throw new AuthorizationError("Authentication required.", 401);
  if (userError) {
    if (isDefinitiveAuthFailure(userError)) {
      throw new AuthorizationError("Authentication required.", 401);
    }
    // Includes AuthRetryableFetchError, network failures, 429 and 5xx.
    throw new Error("Authentication service temporarily unavailable.", { cause: userError });
  }
  // Explicit narrowing after handling both error and empty-session cases.
  if (!user) throw new AuthorizationError("Authentication required.", 401);

  const { data: profile, error: profileError } = await sessionClient
    .from("profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError) throw new Error("Unable to verify account authorization.", { cause: profileError });
  if (profile?.role !== requiredRole) {
    throw new AuthorizationError("Required account role is not available.", 403);
  }
  return {
    user,
    profile: {
      role: requiredRole,
      full_name: typeof profile.full_name === "string" ? profile.full_name : null,
    },
  };
});

export function requireRole(
  requiredRole: "admin" | "teacher" | "student",
  existingSessionClient?: SessionClient,
): Promise<{ user: User; profile: VerifiedProfile }> {
  return requireRoleForRequest(requiredRole, existingSessionClient);
}

export function requireAdmin(sessionClient?: SessionClient): Promise<{ user: User; profile: VerifiedProfile }> {
  return requireRole("admin", sessionClient);
}

export function requireTeacher(sessionClient?: SessionClient): Promise<{ user: User; profile: VerifiedProfile }> {
  return requireRole("teacher", sessionClient);
}

export function requireStudent(sessionClient?: SessionClient): Promise<{ user: User; profile: VerifiedProfile }> {
  return requireRole("student", sessionClient);
}


/** Allows the shared staff login surface while preserving strict role checks. */
export async function requireStaff(): Promise<{ user: User; profile: VerifiedProfile }> {
  const sessionClient = await createSupabaseServerClient();
  const { data: { user }, error: userError } = await sessionClient.auth.getUser();
  if (userError || !user) throw new AuthorizationError("Authentication required.", 401);

  const { data: profile, error: profileError } = await sessionClient
    .from("profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .maybeSingle();
  if (profileError) throw new Error("Unable to verify account authorization.");
  if (profile?.role !== "teacher" && profile?.role !== "admin") {
    throw new AuthorizationError("Staff account required.", 403);
  }

  return {
    user,
    profile: {
      role: profile.role,
      full_name: typeof profile.full_name === "string" ? profile.full_name : null,
    },
  };
}
