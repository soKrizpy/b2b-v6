import { afterEach, describe, expect, it, vi } from "vitest";
import { isPerfLoggingEnabled, logPerf } from "./perf-log";

describe("perf-log", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("disables console.info performance logs in production while keeping error logging intact", () => {
    vi.stubEnv("NODE_ENV", "production");
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(isPerfLoggingEnabled()).toBe(false);
    logPerf("[b2b-perf]", { event: "dashboard_hydrated", duration_ms: 12 });
    logPerf({ event: "b2b_perf", route: "/student", duration_ms: 15 });
    console.error("fatal error");

    expect(infoSpy).not.toHaveBeenCalled();
    expect(errorSpy).toHaveBeenCalledWith("fatal error");
  });

  it("logs structured info telemetry outside production", () => {
    vi.stubEnv("NODE_ENV", "development");
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});

    expect(isPerfLoggingEnabled()).toBe(true);
    logPerf("[b2b-perf]", { event: "staff_session_api", total_ms: 10 });
    logPerf({ event: "b2b_perf", route: "/student/lessons", duration_ms: 25 });

    expect(infoSpy).toHaveBeenCalledTimes(2);
    expect(infoSpy).toHaveBeenNthCalledWith(1, "[b2b-perf]", '{"event":"staff_session_api","total_ms":10}');
    expect(infoSpy).toHaveBeenNthCalledWith(2, '{"event":"b2b_perf","route":"/student/lessons","duration_ms":25}');
  });
});
