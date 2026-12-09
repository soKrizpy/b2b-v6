"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function StudentLogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function logout() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/student/logout", {
        method: "POST",
        cache: "no-store",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      const result = (await response.json()) as { success?: boolean; error?: string };
      if (!response.ok || !result.success) {
        setError(result.error || "Logout belum berhasil. Silakan coba lagi.");
        return;
      }
      router.replace("/?tab=student");
      router.refresh();
    } catch {
      setError("Layanan logout sementara tidak tersedia. Silakan coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button className="workspace-logout-button" type="button" onClick={logout} disabled={busy}>
        {busy ? "Keluar..." : "Keluar"}
      </button>
      {error ? <p className="mpin-error" role="alert">{error}</p> : null}
    </div>
  );
}
