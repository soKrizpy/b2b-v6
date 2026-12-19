"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";

type LoginResponse = { success?: boolean; error?: string };

type StudentLoginFormProps = { onLoginSuccess?: () => void; onLoginFailure?: () => void };

export default function StudentLoginForm({ onLoginSuccess, onLoginFailure }: StudentLoginFormProps) {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [mpin, setMpin] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!phone.trim() || mpin.length !== 6) {
      setError("Isi nomor WhatsApp dan MPIN 6 digit terlebih dahulu.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/student/login", {
        method: "POST",
        cache: "no-store",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone.trim(), mpin }),
      });
      const result = (await response.json()) as LoginResponse;
      if (!response.ok || !result.success) {
        onLoginFailure?.();
        setError(result.error || "Nomor WhatsApp atau MPIN belum cocok. Coba periksa lagi ya. Lupa MPIN? Minta bantuan pengajarmu.");
        return;
      }
      setMpin("");
      onLoginSuccess?.();
      window.setTimeout(() => {
        router.replace("/student");
        router.refresh();
      }, 500);
    } catch {
      onLoginFailure?.();
      setError("Layanan masuk siswa sedang tidak tersedia. Coba lagi sebentar ya.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="v6-form" onSubmit={submit} noValidate>
      <div className="v6-field">
        <label htmlFor="student-phone">Nomor WhatsApp</label>
        <input
          id="student-phone"
          className="v6-input"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          minLength={10}
          maxLength={24}
          value={phone}
          onChange={(event) => setPhone(event.target.value.slice(0, 24))}
          placeholder="08xxxxxxxxxx"
        />
      </div>
      <div className="v6-field">
        <label htmlFor="student-mpin">MPIN (6 digit angka)</label>
<div className="v6-input-wrap">
<input id="student-mpin" className="v6-input v6-input--pin" type="password" inputMode="numeric" autoComplete="current-password" required pattern="[0-9]{6}" minLength={6} maxLength={6} value={mpin} onChange={(event) => setMpin(event.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="••••••"/>
<button className="v6-eye-toggle" type="button" aria-label="Tahan untuk melihat MPIN" onPointerDown={() => document.getElementById("student-mpin")?.setAttribute("type", "text")} onPointerUp={() => document.getElementById("student-mpin")?.setAttribute("type", "password")} onPointerLeave={() => document.getElementById("student-mpin")?.setAttribute("type", "password")} onBlur={() => document.getElementById("student-mpin")?.setAttribute("type", "password")}>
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
        Masuk ke Ruang Belajar
      </Button>
      {error ? <p className="v6-alert" role="alert">{error}</p> : null}
    </form>
  );
}
