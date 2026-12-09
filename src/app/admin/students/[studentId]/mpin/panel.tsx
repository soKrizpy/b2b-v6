"use client";

import { useState, type FormEvent } from "react";

type ApiResult = { success?: boolean; mpin?: string; error?: string };

export default function MpinAdminPanel({ studentId }: { studentId: string }) {
  const [revealedMpin, setRevealedMpin] = useState("");
  const [newMpin, setNewMpin] = useState("");
  const [busy, setBusy] = useState<"reveal" | "update" | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function revealMpin() {
    setBusy("reveal");
    setMessage("");
    setError("");
    try {
      const response = await fetch(
        `/api/admin/students/${encodeURIComponent(studentId)}/mpin/reveal`,
        { method: "POST", cache: "no-store", credentials: "same-origin" },
      );
      const result = (await response.json()) as ApiResult;
      if (!response.ok || !result.success || !/^\d{6}$/.test(result.mpin ?? "")) {
        throw new Error(result.error || "MPIN tidak dapat ditampilkan.");
      }
      setRevealedMpin(result.mpin!);
      setMessage("MPIN berhasil ditampilkan. Aksi ini tercatat dalam audit Admin.");
    } catch (cause) {
      setRevealedMpin("");
      setError(cause instanceof Error ? cause.message : "Terjadi kesalahan.");
    } finally {
      setBusy(null);
    }
  }

  async function updateMpin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{6}$/.test(newMpin)) {
      setError("MPIN harus tepat enam digit angka.");
      return;
    }
    setBusy("update");
    setMessage("");
    setError("");
    try {
      const response = await fetch(
        `/api/admin/students/${encodeURIComponent(studentId)}/mpin`,
        {
          method: "PUT",
          cache: "no-store",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mpin: newMpin }),
        },
      );
      const result = (await response.json()) as ApiResult;
      if (!response.ok || !result.success) {
        throw new Error(result.error || "MPIN belum dapat disimpan.");
      }
      setNewMpin("");
      setRevealedMpin("");
      setMessage("MPIN baru berhasil dienkripsi dan disimpan. Nilainya tidak ditampilkan kembali otomatis.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Terjadi kesalahan.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <section className="mpin-card" aria-labelledby="mpin-heading">
      <p className="mpin-eyebrow">ADMIN · KREDENSIAL SISWA</p>
      <h1 id="mpin-heading">Kelola MPIN Siswa</h1>
      <p className="mpin-description">
        MPIN disimpan sebagai ciphertext AES-256-GCM. Pengungkapan dan perubahan
        hanya melalui API server yang memeriksa role Admin dan mencatat audit.
      </p>
      <div className="mpin-student-id">
        <span>ID siswa</span>
        <code>{studentId}</code>
      </div>

      <section className="mpin-section" aria-labelledby="reveal-heading">
        <h2 id="reveal-heading">Lihat MPIN saat ini</h2>
        <p>Nilai hanya diminta saat tombol ditekan dan tidak disimpan di database sebagai teks biasa.</p>
        <button
          className="mpin-button mpin-button-secondary"
          type="button"
          onClick={revealMpin}
          disabled={busy !== null}
        >
          {busy === "reveal" ? "Memeriksa..." : "Tampilkan MPIN"}
        </button>
        {revealedMpin ? (
          <div className="mpin-revealed">
            <output aria-label="MPIN siswa">{revealedMpin}</output>
            <button type="button" className="mpin-text-button" onClick={() => setRevealedMpin("")}>
              Sembunyikan
            </button>
          </div>
        ) : null}
      </section>

      <section className="mpin-section" aria-labelledby="update-heading">
        <h2 id="update-heading">Atur atau ganti MPIN</h2>
        <p>Gunakan enam digit angka. Ini juga menjadi proses pembuatan kredensial v5 pertama bagi siswa.</p>
        <form onSubmit={updateMpin} className="mpin-form">
          <label htmlFor="new-mpin">MPIN baru</label>
          <input
            id="new-mpin"
            type="password"
            inputMode="numeric"
            autoComplete="new-password"
            pattern="[0-9]{6}"
            minLength={6}
            maxLength={6}
            value={newMpin}
            onChange={(event) => setNewMpin(event.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="••••••"
            aria-describedby="mpin-hint"
          />
          <small id="mpin-hint">Tepat 6 digit angka.</small>
          <button className="mpin-button" type="submit" disabled={busy !== null || newMpin.length !== 6}>
            {busy === "update" ? "Menyimpan..." : "Simpan MPIN baru"}
          </button>
        </form>
      </section>

      {message ? <p className="mpin-message" role="status">{message}</p> : null}
      {error ? <p className="mpin-error" role="alert">{error}</p> : null}
      <p className="mpin-warning">
        Jangan membagikan MPIN melalui chat atau mencatatnya di tempat yang dapat diakses umum.
      </p>
    </section>
  );
}
