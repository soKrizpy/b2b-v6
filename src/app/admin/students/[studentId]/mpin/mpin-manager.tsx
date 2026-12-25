"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type ApiResult = { success?: boolean; mpin?: string; error?: string; scanned?: number; rewrapped?: number; alreadyCurrent?: number; partial?: boolean };

function EyeIcon({ visible }: { visible: boolean }) {
  return visible ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3l18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.2-2.4 3.3" />
      <path d="M6.2 6.2C3.9 7.6 2.7 9.6 2.5 12c.5 1.3 1.7 3.2 4.1 4.7A10.4 10.4 0 0 0 12 19c1.1 0 2.1-.2 3-.5" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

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
      if (!response.ok || !result.success || typeof result.mpin !== "string" || !/^\\d{6}$/.test(result.mpin)) {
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
    if (!/^\\d{6}$/.test(newMpin)) return;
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
            <p>Tekan ikon mata untuk melihat MPIN. MPIN otomatis disembunyikan kembali setelah 15 detik.</p>
            <div className="mpin-reveal-field">
              <input
                aria-label="MPIN saat ini"
                type={revealedMpin ? "text" : "password"}
                value={revealedMpin}
                placeholder="••••••"
                readOnly
                autoComplete="off"
              />
              <button
                className="mpin-visibility-button"
                type="button"
                onClick={revealedMpin ? hideMpin : reveal}
                disabled={busy}
                aria-label={revealedMpin ? "Sembunyikan MPIN" : "Tampilkan MPIN"}
                title={revealedMpin ? "Sembunyikan MPIN" : "Tampilkan MPIN"}
              >
                <EyeIcon visible={Boolean(revealedMpin)} />
              </button>
            </div>
            {busy ? <small role="status">Memuat MPIN...</small> : null}
          </section>
          <section className="mpin-section">
            <h2>Ubah MPIN</h2>
            <p>MPIN harus tepat enam digit. MPIN disimpan dalam bentuk terenkripsi, bukan teks biasa.</p>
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
                onChange={(event) => setNewMpin(event.target.value.replace(/\\D/g, "").slice(0, 6))}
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
