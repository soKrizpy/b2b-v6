import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createSupabaseBrowserClient: vi.fn(),
}));

vi.mock("@/lib/supabase/browser", () => ({
  createSupabaseBrowserClient: mocks.createSupabaseBrowserClient,
}));

import { subscribeToWorkspaceAuthSession } from "./workspace-session";

describe("workspace browser auth session", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates and subscribes to the browser client for the workspace lifetime", () => {
    const unsubscribe = vi.fn();
    const onAuthStateChange = vi.fn(() => ({
      data: { subscription: { unsubscribe } },
    }));
    const client = { auth: { onAuthStateChange } };
    mocks.createSupabaseBrowserClient.mockReturnValue(client);

    const session = subscribeToWorkspaceAuthSession();

    expect(mocks.createSupabaseBrowserClient).toHaveBeenCalledOnce();
    expect(onAuthStateChange).toHaveBeenCalledOnce();
    expect(session.client).toBe(client);

    session.unsubscribe();
    expect(unsubscribe).toHaveBeenCalledOnce();
  });
});
