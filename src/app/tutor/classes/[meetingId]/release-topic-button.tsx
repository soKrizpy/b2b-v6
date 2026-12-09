"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ReleaseTopicButton({
  meetingId,
  studentId,
  initialReleased = false,
}: {
  meetingId: number;
  studentId: string;
  initialReleased?: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [opened, setOpened] = useState(initialReleased);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function openTopic() {
    setBusy(true);
    setMessage("");
    setIsError(false);
    try {
      const response = await fetch(`/api/tutor/classes/${meetingId}/release-topic`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Topik belum dapat dibuka.");
      setOpened(true);
      setMessage(result.message || "Topik berhasil dirilis untuk siswa.");
      router.refresh();
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "Topik belum dapat dibuka.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="quest-release-control">
      <button type="button" className="quest-release-button" onClick={openTopic} disabled={busy || opened}>
        {busy ? "Merilis..." : opened ? "Topik Sudah Dirilis ✓" : "Rilis Topik Ini"}
      </button>
      {message && (
        <span className={isError ? "mpin-error" : "mpin-message"} role={isError ? "alert" : "status"}>
          {message}
        </span>
      )}
    </div>
  );
}
