"use client";

import { useEffect, useRef, useState } from "react";

type RevealResult = {
  success?: boolean;
  mpin?: string;
  error?: string;
};

/** Reveals a student's complete MPIN only inside the authenticated Admin student list. */
export default function AdminStudentMpinReveal({
  studentId,
}: {
  studentId: string;
}) {
  const [mpin, setMpin] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const errorTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function hide() {
    setMpin("");
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
    if (errorTimer.current) clearTimeout(errorTimer.current);
  }, []);

  async function reveal() {
    setBusy(true);
    setError("");
    if (errorTimer.current) clearTimeout(errorTimer.current);
    errorTimer.current = null;
    hide();
    try {
      const response = await fetch(
        `/api/admin/students/${encodeURIComponent(studentId)}/mpin/reveal`,
        {
          method: "POST",
          cache: "no-store",
          credentials: "same-origin",
        },
      );
      const result = (await response.json()) as RevealResult;
      if (
        !response.ok ||
        !result.success ||
        typeof result.mpin !== "string" ||
        !/^\d{6}$/.test(result.mpin)
      ) {
        setError(
          result.error ||
            "MPIN asli tidak tersedia dalam data yang dapat dipulihkan.",
        );
        errorTimer.current = setTimeout(() => setError(""), 3_000);
        return;
      }
      setMpin(result.mpin);
      timer.current = setTimeout(hide, 15_000);
    } catch {
      setError("MPIN tidak dapat ditampilkan saat ini.");
      errorTimer.current = setTimeout(() => setError(""), 3_000);
    } finally {
      setBusy(false);
    }
  }

  function toggleVisibility() {
    if (mpin) {
      hide();
      return;
    }
    void reveal();
  }

  return (
    <div className="admin-student-mpin">
      <output className="mpin-revealed" aria-label={mpin ? "MPIN siswa" : "MPIN siswa tersembunyi"}>
        {mpin || "••••••"}
      </output>
      <button
        className="admin-student-action mpin-button mpin-button-secondary"
        type="button"
        onClick={toggleVisibility}
        disabled={busy}
        aria-label={mpin ? "Sembunyikan MPIN" : "Tampilkan MPIN"}
        aria-pressed={Boolean(mpin)}
        title={mpin ? "Sembunyikan MPIN" : "Tampilkan MPIN"}
      >
        {mpin ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 3l18 18" />
            <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
            <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.2 0 8.8 4.5 9.8 6.1a1.6 1.6 0 0 1 0 1.8 16 16 0 0 1-3.1 3.4" />
            <path d="M6.2 6.2a16.5 16.5 0 0 0-4 4.9 1.6 1.6 0 0 0 0 1.8C3.2 14.5 6.8 19 12 19c1.1 0 2.1-.2 3-.6" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2.2 12s3.5-7 9.8-7 9.8 7 9.8 7-3.5 7-9.8 7-9.8-7-9.8-7Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </button>
      {busy ? <span className="mpin-description">Memuat...</span> : null}
      {error ? (
        <div className="admin-mpin-toast" role="alert" aria-live="assertive">
          {error}
        </div>
      ) : null}
    </div>
  );
}
