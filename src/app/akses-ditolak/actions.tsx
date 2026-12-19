"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";

export default function AccessDeniedActions() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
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
        setError(result.error || "Belum berhasil keluar. Silakan coba lagi.");
        return;
      }
      router.replace("/");
      router.refresh();
    } catch {
      setError("Layanan keluar sementara tidak tersedia. Silakan coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="v6-actions-row">
        <Button variant="secondary" className="v6-btn--danger" loading={busy} onClick={handleLogout}>
          Keluar
        </Button>
        <Button variant="secondary" onClick={() => router.push("/")}>
          Kembali ke beranda
        </Button>
      </div>
      {error ? (
        <p className="v6-alert" role="alert" style={{ marginTop: "1rem" }}>
          {error}
        </p>
      ) : null}
    </>
  );
}
