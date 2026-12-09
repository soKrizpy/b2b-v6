"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";

type LoginResponse = { success?: boolean; error?: string };

export default function StudentLoginForm() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [mpin, setMpin] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
        setError(result.error || "Nomor WhatsApp atau MPIN belum cocok. Yuk cek lagi pelan-pelan.");
        return;
      }
      setMpin("");
      router.replace("/student");
      router.refresh();
    } catch {
      setError("Layanan masuk siswa sedang tidak tersedia. Coba lagi sebentar ya.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="v6-form" onSubmit={submit}>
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
        <label htmlFor="student-mpin">MPIN enam digit</label>
        <input
          id="student-mpin"
          className="v6-input v6-input--pin"
          type="password"
          inputMode="numeric"
          autoComplete="current-password"
          required
          pattern="[0-9]{6}"
          minLength={6}
          maxLength={6}
          value={mpin}
          onChange={(event) => setMpin(event.target.value.replace(/\D/g, "").slice(0, 6))}
          placeholder="••••••"
        />
      </div>
      <Button
        type="submit"
        variant="primary"
        fullWidth
        loading={busy}
        disabled={busy || !phone.trim() || mpin.length !== 6}
      >
        Masuk ke Ruang Belajar
      </Button>
      {error ? <p className="v6-alert" role="alert">{error}</p> : null}
    </form>
  );
}
