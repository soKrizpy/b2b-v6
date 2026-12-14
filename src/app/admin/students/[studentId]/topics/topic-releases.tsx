"use client";
import { useState } from "react";

type Topic = { id: number; moduleTitle: string; title: string; orderIndex: number; released: boolean };
export default function AdminStudentTopicReleases({ studentId, topics }: { studentId: string; topics: Topic[] }) {
  const [released, setReleased] = useState(() => new Set(topics.filter((topic) => topic.released).map((topic) => topic.id)));
  const [busy, setBusy] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  async function release(topicId: number) {
    setBusy(topicId); setError(""); setNotice("");
    try {
      const response = await fetch(`/api/admin/students/${encodeURIComponent(studentId)}/release-topic`, {
        method: "POST", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topicId }),
      });
      const result = await response.json() as { success?: boolean; error?: string; message?: string };
      if (!response.ok || !result.success) { setError(result.error || "Topik belum dapat dibuka."); return; }
      setReleased((current) => new Set(current).add(topicId));
      setNotice(result.message || "Topik berhasil dibuka.");
    } catch { setError("Topik belum dapat dibuka. Periksa koneksi lalu coba lagi."); }
    finally { setBusy(null); }
  }
  return <div className="mpin-manager">
    {topics.map((topic) => {
      const isReleased = released.has(topic.id);
      return <article className="admin-student-module-row" key={topic.id} data-topic-id={topic.id}>
        <div className="admin-student-module-copy">
          <small>{topic.moduleTitle} · Topik {topic.orderIndex}</small>
          <strong>{topic.title}</strong>
          <span className={"admin-student-module-status " + (isReleased ? "is-active" : "is-paused")}>{isReleased ? "Sudah dibuka" : "Terkunci"}</span>
        </div>
        <button type="button" className="mpin-button admin-student-module-action" disabled={isReleased || busy !== null} onClick={() => release(topic.id)}>
          {busy === topic.id ? "Membuka..." : isReleased ? "Terbuka" : "Buka Topik"}
        </button>
      </article>;
    })}
    {notice ? <p className="mpin-message" role="status">{notice}</p> : null}
    {error ? <p className="mpin-error" role="alert">{error}</p> : null}
  </div>;
}
