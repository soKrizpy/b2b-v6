import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  notFound: vi.fn(() => {
    throw new Error("NOT_FOUND");
  }),
}));

vi.mock("next/navigation", () => ({ notFound: mocks.notFound }));
vi.mock("@/styles/v6-tokens.css", () => ({}));

import V6UiDevPage from "./page";

describe("/dev/v6-ui page guard", () => {
  const originalEnv = process.env.NODE_ENV;

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.stubEnv("NODE_ENV", originalEnv ?? "test");
    vi.clearAllMocks();
  });

  it("calls notFound() in production so /dev/v6-ui returns 404", () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(() => V6UiDevPage()).toThrow("NOT_FOUND");
    expect(mocks.notFound).toHaveBeenCalledOnce();
  });

  it("renders the showcase outside production", () => {
    vi.stubEnv("NODE_ENV", "development");
    const element = V6UiDevPage();
    expect(element).toBeTruthy();
    expect(mocks.notFound).not.toHaveBeenCalled();
  });
});
