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

type StaffLoginFormProps = { onLoginSuccess?: () => void; onLoginFailure?: () => void };

export default function StaffLoginForm({ onLoginSuccess, onLoginFailure }: StaffLoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError("Isi email dan kata sandi terlebih dahulu.");
      return;
    }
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
        onLoginFailure?.();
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
        onLoginFailure?.();
        setError(check.status === 401 || check.status === 403
          ? "Akun ini tidak memiliki akses Tutor atau Admin."
          : "Kami belum bisa memverifikasi akunmu. Coba lagi beberapa saat.");
        return;
      }

      try {
        sessionStorage.setItem("b2b:staff-login-start", String(flowStartedAt));
        sessionStorage.setItem("b2b:staff-login-destination", result.destination);
      } catch {
        // Timing storage is optional; login must work when browser storage is blocked.
      }
      setPassword("");
      onLoginSuccess?.();
      window.setTimeout(() => {
        router.replace(result.destination!);
        router.refresh();
      }, 500);
    } catch {
      onLoginFailure?.();
      setError("Layanan masuk Tutor/Admin belum tersedia. Periksa koneksi dan coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="v6-form" onSubmit={submit} noValidate>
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
<div className="v6-input-wrap">
<input id="staff-password" className="v6-input" type={showPassword ? "text" : "password"} autoComplete="current-password" required maxLength={256} value={password} onChange={(event) => setPassword(event.target.value)}/>
<button className="v6-eye-toggle" type="button" aria-label="Tahan untuk melihat kata sandi" aria-pressed={showPassword} onPointerDown={() => setShowPassword(true)} onPointerUp={() => setShowPassword(false)} onPointerCancel={() => setShowPassword(false)} onPointerLeave={() => setShowPassword(false)} onBlur={() => setShowPassword(false)} onContextMenu={(event) => event.preventDefault()}>
<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" fill="none" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.8"/></svg></button></div>
      </div>
      <Button
        type="submit"
        variant="primary"
        fullWidth
        loading={busy}
        className={busy ? "is-loading" : undefined}
        disabled={busy}
      >
        Masuk sebagai Tutor
      </Button>
      {error ? <p className="v6-alert" role="alert">{error}</p> : null}
    </form>
  );
}
