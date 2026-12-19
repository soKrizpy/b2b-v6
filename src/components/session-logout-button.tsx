"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type SessionLogoutButtonProps = {
  loginPath?: "/admin/login" | "/tutor/login" | "/?tab=staff" | "/";
};

export default function SessionLogoutButton({ loginPath = "/?tab=staff" }: SessionLogoutButtonProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function logout() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/session/logout", {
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
      const destination =
        loginPath === "/admin/login" || loginPath === "/tutor/login" ? "/?tab=staff" : loginPath;
      router.replace(destination);
      router.refresh();
    } catch {
      setError("Layanan logout sementara tidak tersedia. Silakan coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button className="workspace-logout-button" type="button" onClick={logout} disabled={busy} aria-label={busy ? "Sedang keluar" : "Keluar"} title={busy ? "Sedang keluar" : "Keluar"}>
        <svg className="workspace-logout-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 17l5-5-5-5M15 12H3" />
          <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
        </svg>
        <span>{busy ? "Keluar..." : "Keluar"}</span>
      </button>
      {error ? <p className="mpin-error" role="alert">{error}</p> : null}
    </div>
  );
}
