import { describe, expect, it } from "vitest";
import {
  APPROVED_PROJECT_HOST,
  parseApprovedSupabaseUrl,
  resolvePublicSupabaseConfig,
  sanitizeEnvValue,
  SupabaseConfigError,
} from "./config";

describe("Supabase configuration helpers", () => {
  it("trims whitespace and strips matching surrounding quotes", () => {
    expect(sanitizeEnvValue(`  "https://${APPROVED_PROJECT_HOST}"  `)).toBe(
      `https://${APPROVED_PROJECT_HOST}`,
    );
    expect(sanitizeEnvValue(` 'abc-key ' `)).toBe("abc-key");
    expect(sanitizeEnvValue(undefined)).toBe("");
  });

  it("accepts trimmed, quoted, or bare approved host URLs", () => {
    expect(parseApprovedSupabaseUrl(`  "https://${APPROVED_PROJECT_HOST}/"  `).origin).toBe(
      `https://${APPROVED_PROJECT_HOST}`,
    );
    expect(parseApprovedSupabaseUrl(APPROVED_PROJECT_HOST).origin).toBe(
      `https://${APPROVED_PROJECT_HOST}`,
    );
  });

  it("throws SupabaseConfigError with MISSING_CONFIG when env vars are missing", () => {
    expect(() =>
      resolvePublicSupabaseConfig({ rawUrl: "", publishableKey: "" }),
    ).toThrowError(SupabaseConfigError);

    try {
      resolvePublicSupabaseConfig({ rawUrl: undefined, publishableKey: "key" });
    } catch (error) {
      expect(error).toBeInstanceOf(SupabaseConfigError);
      expect((error as SupabaseConfigError).code).toBe("MISSING_CONFIG");
      expect((error as Error).message).toBe("Supabase public connection is not configured.");
    }
  });

  it("throws SupabaseConfigError with INVALID_URL for malformed URLs", () => {
    try {
      resolvePublicSupabaseConfig({ rawUrl: "not a valid url", publishableKey: "key" });
      expect.unreachable("Should have thrown");
    } catch (error) {
      expect(error).toBeInstanceOf(SupabaseConfigError);
      expect((error as SupabaseConfigError).code).toBe("INVALID_URL");
      expect((error as Error).message).toBe("Supabase project URL is invalid.");
    }
  });

  it("rejects unapproved hosts, non-https protocols, and unexpected URL paths", () => {
    for (const badUrl of [
      "https://another-project.supabase.co",
      `http://${APPROVED_PROJECT_HOST}`,
      `https://${APPROVED_PROJECT_HOST}/rest/v1`,
      `https://${APPROVED_PROJECT_HOST}:8443`,
    ]) {
      try {
        resolvePublicSupabaseConfig({ rawUrl: badUrl, publishableKey: "key" });
        expect.unreachable(`Should have rejected ${badUrl}`);
      } catch (error) {
        expect(error).toBeInstanceOf(SupabaseConfigError);
        expect((error as SupabaseConfigError).code).toBe("UNAPPROVED_PROJECT");
        expect((error as Error).message).toBe(
          "Supabase URL does not match the approved Bits2Bytes project.",
        );
      }
    }
  });
});
