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

  function hide() {
    setMpin("");
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function reveal() {
    setBusy(true);
    setError("");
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
        !/^\\d{6}$/.test(result.mpin)
      ) {
        setError(
          result.error ||
            "MPIN asli tidak tersedia dalam data yang dapat dipulihkan.",
        );
        return;
      }
      setMpin(result.mpin);
      timer.current = setTimeout(hide, 15_000);
    } catch {
      setError("MPIN tidak dapat ditampilkan saat ini.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="admin-student-mpin">
      {mpin ? (
        <>
          <output className="mpin-revealed" aria-label="MPIN siswa">
            {mpin}
          </output>
          <button
            className="mpin-text-button"
            type="button"
            onClick={hide}
            disabled={busy}
          >
            Sembunyikan
          </button>
        </>
      ) : (
        <button
          className="admin-student-action mpin-button mpin-button-secondary"
          type="button"
          onClick={reveal}
          disabled={busy}
        >
          {busy ? "Memuat..." : "Tampilkan MPIN"}
        </button>
      )}
      {error ? (
        <span className="mpin-error" role="status">
          {error}
        </span>
      ) : null}
    </div>
  );
}
