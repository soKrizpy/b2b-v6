"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type ApiResult = { success?: boolean; mpin?: string; error?: string; scanned?: number; rewrapped?: number; alreadyCurrent?: number; partial?: boolean };

export default function MpinManager({
  studentId,
  enabled,
}: {
  studentId: string;
  enabled: boolean;
}) {
  const [revealedMpin, setRevealedMpin] = useState("");
  const [newMpin, setNewMpin] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function hideMpin() {
    setRevealedMpin("");
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = null;
  }

  useEffect(() => () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
  }, []);

  async function reveal() {
    setBusy(true);
    setError("");
    setNotice("");
    hideMpin();
    try {
      const response = await fetch(
        `/api/admin/students/${encodeURIComponent(studentId)}/mpin/reveal`,
        { method: "POST", cache: "no-store", credentials: "same-origin" },
      );
      const result = (await response.json()) as ApiResult;
      if (!response.ok || !result.success || typeof result.mpin !== "string" || !/^\d{6}$/.test(result.mpin)) {
        setError(result.error || "MPIN belum tersedia.");
        return;
      }
      setRevealedMpin(result.mpin);
      hideTimer.current = setTimeout(hideMpin, 15_000);
    } catch {
      setError("MPIN tidak dapat ditampilkan saat ini.");
    } finally {
      setBusy(false);
    }
  }

  async function rewrapAll() {
    if (!window.confirm(
      "Jalankan rewrap DEK untuk semua MPIN v5? Nilai MPIN siswa tidak berubah. Pastikan backup KEK terbaru sudah diverifikasi.",
    )) return;

    setBusy(true);
    setError("");
    setNotice("");
    hideMpin();
    try {
      const response = await fetch("/api/admin/mpin/rewrap", {
        method: "POST",
        cache: "no-store",
        credentials: "same-origin",
      });
      const result = (await response.json()) as ApiResult;
      if (!response.ok || !result.success) {
        if (result.partial) {
          setNotice(
            `Proses berhenti sebagian: ${result.rewrapped ?? 0} DEK diperbarui dari ${result.scanned ?? 0} data yang diperiksa. Jalankan kembali setelah penyebab diperbaiki.`,
          );
        }
        setError(result.error || "Rotasi kunci belum berhasil.");
        return;
      }
      setNotice(
        `Rotasi selesai: ${result.rewrapped ?? 0} DEK diperbarui; ${result.alreadyCurrent ?? 0} sudah menggunakan key aktif.`,
      );
    } catch {
      setError("Rotasi kunci tidak dapat dijalankan saat ini.");
    } finally {
      setBusy(false);
    }
  }

  async function update(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{6}$/.test(newMpin)) return;
    setBusy(true);
    setError("");
    setNotice("");
    hideMpin();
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
        setError(result.error || "MPIN belum dapat disimpan.");
        return;
      }
      setNewMpin("");
      setNotice("MPIN baru berhasil dienkripsi dan disimpan.");
    } catch {
      setError("MPIN belum dapat disimpan. Silakan coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mpin-manager">
      {!enabled ? (
        <p className="mpin-warning" role="status">
          Pengelolaan MPIN v5 masih terkunci. Aktifkan hanya setelah KEK server-side,
          backup terenkripsi, dan uji pemulihan selesai.
        </p>
      ) : (
        <>
          <section className="mpin-section">
            <h2>MPIN saat ini</h2>
            <p>MPIN hanya ditampilkan atas permintaan Admin dan otomatis disembunyikan setelah 15 detik.</p>
            <button className="mpin-button" type="button" onClick={reveal} disabled={busy}>
              {busy ? "Memproses..." : "Tampilkan MPIN"}
            </button>
            {revealedMpin ? (
              <div className="mpin-revealed">
                <output aria-label="MPIN siswa">{revealedMpin}</output>
                <button className="mpin-text-button" type="button" onClick={hideMpin}>
                  Sembunyikan
                </button>
              </div>
            ) : null}
          </section>
          <section className="mpin-section">
            <h2>Ubah MPIN</h2>
            <p>MPIN harus tepat enam digit. Nilai disimpan sebagai ciphertext AES-256-GCM, bukan plaintext.</p>
            <form className="mpin-form" onSubmit={update}>
              <label htmlFor="new-student-mpin">MPIN baru</label>
              <input
                id="new-student-mpin"
                type="password"
                inputMode="numeric"
                autoComplete="new-password"
                pattern="[0-9]{6}"
                minLength={6}
                maxLength={6}
                required
                value={newMpin}
                onChange={(event) => setNewMpin(event.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="••••••"
              />
              <button className="mpin-button" type="submit" disabled={busy || newMpin.length !== 6}>
                {busy ? "Menyimpan..." : "Simpan MPIN"}
              </button>
            </form>
          </section>
          <section className="mpin-section">
            <h2>Rotasi kunci enkripsi</h2>
            <p>
              Rewrap membungkus ulang DEK dengan KEK aktif tanpa mengubah MPIN atau ciphertext.
              Pastikan backup terbaru sudah diverifikasi sebelum menjalankan.
            </p>
            <button className="mpin-button" type="button" onClick={rewrapAll} disabled={busy}>
              {busy ? "Memproses..." : "Jalankan rewrap DEK"}
            </button>
          </section>
        </>
      )}
      {notice ? <p className="mpin-message" role="status">{notice}</p> : null}
      {error ? <p className="mpin-error" role="alert">{error}</p> : null}
    </div>
  );
}
