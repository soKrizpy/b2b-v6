import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createClient: vi.fn(),
}));

vi.mock("@supabase/supabase-js", () => ({
  createClient: mocks.createClient,
}));

import { createSupabaseAdminClient } from "./admin";
import { SupabaseConfigError } from "./config";

const url = "https://enfqoofluceqrlcjemfu.supabase.co";

describe("createSupabaseAdminClient", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.createClient.mockReturnValue({ auth: {} });
  });

  it("prefers SUPABASE_SECRET_KEY when both modern and legacy keys are configured", () => {
    const client = createSupabaseAdminClient({
      NEXT_PUBLIC_SUPABASE_URL: url,
      SUPABASE_SECRET_KEY: "modern-secret-key",
      SUPABASE_SERVICE_ROLE_KEY: "legacy-service-role-key",
    });

    expect(client).toBeDefined();
    expect(mocks.createClient).toHaveBeenCalledWith(
      url,
      "modern-secret-key",
      expect.objectContaining({
        auth: {
          autoRefreshToken: false,
          persistSession: false,
          detectSessionInUrl: false,
        },
      }),
    );
  });

  it("continues to support the legacy service-role key when the modern key is absent", () => {
    createSupabaseAdminClient({
      NEXT_PUBLIC_SUPABASE_URL: url,
      SUPABASE_SERVICE_ROLE_KEY: "legacy-service-role-key",
    });

    expect(mocks.createClient).toHaveBeenCalledWith(
      url,
      "legacy-service-role-key",
      expect.any(Object),
    );
  });

  it("fails closed when neither privileged key is configured", () => {
    expect(() =>
      createSupabaseAdminClient({ NEXT_PUBLIC_SUPABASE_URL: url }),
    ).toThrowError(SupabaseConfigError);

    expect(mocks.createClient).not.toHaveBeenCalled();
  });
});
