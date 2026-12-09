"use client";

import { useEffect } from "react";
import { logPerf } from "@/lib/perf-log";

/**
 * Measures login-submit to dashboard hydration using a timestamp only.
 * No account identifiers, credentials, or user data are read or stored.
 */
export default function PerformanceProbe({ page }: { page: "admin" | "tutor" | "student" }) {
  useEffect(() => {
    try {
      const rawStart = sessionStorage.getItem("b2b:staff-login-start");
      const destination = sessionStorage.getItem("b2b:staff-login-destination");
      if (rawStart && (page !== "admin" || destination === "/admin/students")) {
        const start = Number(rawStart);
        const elapsed = performance.now() - start;
        if (Number.isFinite(start) && elapsed >= 0 && elapsed < 10 * 60 * 1000) {
          logPerf("[b2b-perf]", {
            event: "dashboard_hydrated",
            page,
            login_to_hydration_ms: Math.round(elapsed),
          });
        }
        sessionStorage.removeItem("b2b:staff-login-start");
        sessionStorage.removeItem("b2b:staff-login-destination");
      }
    } catch {
      // Performance measurement must never interfere with dashboard rendering.
    }
  }, [page]);

  return null;
}
