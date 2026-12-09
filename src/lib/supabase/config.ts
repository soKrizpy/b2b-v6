export const APPROVED_PROJECT_HOST = "enfqoofluceqrlcjemfu.supabase.co";

export type SupabaseConfigErrorCode =
  | "MISSING_CONFIG"
  | "INVALID_URL"
  | "UNAPPROVED_PROJECT"
  | "AMBIGUOUS_SERVER_KEY";

export class SupabaseConfigError extends Error {
  constructor(
    message: string,
    public readonly code: SupabaseConfigErrorCode,
  ) {
    super(message);
    this.name = "SupabaseConfigError";
  }
}

export function sanitizeEnvValue(value?: string): string {
  const trimmed = value?.trim() ?? "";
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

export function parseApprovedSupabaseUrl(
  rawUrl?: string,
  missingMessage = "Supabase project URL is not configured.",
): URL {
  const cleaned = sanitizeEnvValue(rawUrl);
  if (!cleaned) {
    throw new SupabaseConfigError(missingMessage, "MISSING_CONFIG");
  }

  const candidate =
    cleaned === APPROVED_PROJECT_HOST || cleaned === `${APPROVED_PROJECT_HOST}/`
      ? `https://${cleaned}`
      : cleaned;

  let url: URL;
  try {
    url = new URL(candidate);
  } catch {
    throw new SupabaseConfigError("Supabase project URL is invalid.", "INVALID_URL");
  }

  if (
    url.protocol !== "https:" ||
    url.hostname !== APPROVED_PROJECT_HOST ||
    url.port ||
    url.username ||
    url.password ||
    (url.pathname !== "" && url.pathname !== "/")
  ) {
    throw new SupabaseConfigError(
      "Supabase URL does not match the approved Bits2Bytes project.",
      "UNAPPROVED_PROJECT",
    );
  }

  return url;
}

export function resolvePublicSupabaseConfig(params: {
  rawUrl?: string;
  publishableKey?: string;
}): { url: string; publishableKey: string } {
  const rawUrl = sanitizeEnvValue(params.rawUrl);
  const publishableKey = sanitizeEnvValue(params.publishableKey);

  if (!rawUrl || !publishableKey) {
    throw new SupabaseConfigError(
      "Supabase public connection is not configured.",
      "MISSING_CONFIG",
    );
  }

  const url = parseApprovedSupabaseUrl(rawUrl, "Supabase public connection is not configured.");
  return { url: url.origin, publishableKey };
}
