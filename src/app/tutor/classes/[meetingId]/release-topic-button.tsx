"use client";

import { useState } from "react";

export default function ReleaseTopicButton({
  meetingId,
  initialReleased = false,
}: {
  meetingId: number;
  initialReleased?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [released, setReleased] = useState(initialReleased);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function releaseTopic() {
    if (busy) return;
    setBusy(true);
    setMessage("");
    setIsError(false);
    try {
      const response = await fetch(`/api/tutor/classes/${meetingId}/release-topic`, {
        method: "POST",
        cache: "no-store",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ allStudents: true }),
      });
      const result = await response.json() as { success?: boolean; message?: string; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error || "Topik belum dapat dirilis.");
      setReleased(true);
      setMessage(result.message || "Topik berhasil dirilis untuk siswa yang memenuhi syarat.");
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "Topik belum dapat dirilis.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="quest-release-control">
      <a
        className="quest-release-button"
        href={`/tutor/classes/${meetingId}/topic`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => void releaseTopic()}
        aria-label="Buka materi di tab baru dan rilis topik untuk siswa"
      >
        {busy ? "Membuka topik..." : released ? <>Buka topik · Sudah dirilis <span aria-hidden="true">✓</span></> : "Buka topik"}
      </a>
      {message ? <span className={isError ? "mpin-error" : "mpin-message"} role={isError ? "alert" : "status"}>{message}</span> : null}
    </div>
  );
}
