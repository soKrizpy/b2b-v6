"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

type StaffSessionResponse = {
  success?: boolean;
  destination?: "/tutor" | "/admin";
  error?: string;
};

export default function StaffLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const flowStartedAt = performance.now();
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError) {
        setError("Email atau kata sandi belum sesuai.");
        return;
      }

      const check = await fetch("/api/staff/session", {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
      });
      const result = (await check.json()) as StaffSessionResponse;
      if (!check.ok || !result.success ||
          (result.destination !== "/tutor" && result.destination !== "/admin")) {
        await supabase.auth.signOut();
        setError(check.status === 401 || check.status === 403
          ? "Akun ini tidak memiliki akses Tutor atau Admin."
          : "Otorisasi akun belum dapat diverifikasi. Coba lagi nanti.");
        return;
      }

      try {
        sessionStorage.setItem("b2b:staff-login-start", String(flowStartedAt));
        sessionStorage.setItem("b2b:staff-login-destination", result.destination);
      } catch {
        // Timing storage is optional; login must work when browser storage is blocked.
      }
      setPassword("");
      router.replace(result.destination);
      router.refresh();
    } catch {
      setError("Layanan masuk staf belum tersedia. Periksa koneksi dan coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="v6-form" onSubmit={submit}>
      <div className="v6-field">
        <label htmlFor="staff-email">Email Tutor / Admin</label>
        <input
          id="staff-email"
          className="v6-input"
          type="email"
          autoComplete="username"
          required
          maxLength={254}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>
      <div className="v6-field">
        <label htmlFor="staff-password">Kata sandi</label>
        <input
          id="staff-password"
          className="v6-input"
          type="password"
          autoComplete="current-password"
          required
          maxLength={256}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>
      <Button
        type="submit"
        variant="primary"
        fullWidth
        loading={busy}
        disabled={busy || !email.trim() || !password}
      >
        Masuk sebagai Staf
      </Button>
      {error ? <p className="v6-alert" role="alert">{error}</p> : null}
    </form>
  );
}
