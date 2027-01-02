"use client";

import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import { useState } from "react";
import type { SequentialTopicAccessStatus } from "@/lib/lesson-engine/sequential-topic-access";

type Topic = { id: number; moduleTitle: string; title: string; orderIndex: number; status: SequentialTopicAccessStatus };
export default function AdminStudentTopicReleases({ studentId, topics }: { studentId: string; topics: Topic[] }) {
  const [statuses, setStatuses] = useState(() => new Map(topics.map((topic) => [topic.id, topic.status])));
  const [busy, setBusy] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  async function release(topicId: number) {
    setBusy(topicId); setError(""); setNotice("");
    try {
      const response = await fetchWithAdminSessionRecovery(`/api/admin/students/${encodeURIComponent(studentId)}/release-topic`, {
        method: "POST", cache: "no-store", credentials: "same-origin",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topicId }),
      });
      const result = await response.json() as { success?: boolean; error?: string; message?: string };
      if (!response.ok || !result.success) { setError(result.error || "Topik belum dapat dibuka."); return; }
      setStatuses((current) => new Map(current).set(topicId, "Terbuka (Manual)"));
      setNotice(result.message || "Topik berhasil dibuka.");
    } catch { setError("Topik belum dapat dibuka. Periksa koneksi lalu coba lagi."); }
    finally { setBusy(null); }
  }
  return <div className="mpin-manager">
    {topics.map((topic) => {
      const status = statuses.get(topic.id) ?? "Terkunci";
      const isLocked = status === "Terkunci";
      const statusClass = isLocked ? "is-paused" : "is-active";
      return <article className="admin-student-module-row" key={topic.id} data-topic-id={topic.id}>
        <div className="admin-student-module-copy">
          <small>{topic.moduleTitle} · Topik {topic.orderIndex}</small>
          <strong>{topic.title}</strong>
          <span className={"admin-student-module-status " + statusClass}>{status}</span>
        </div>
        {isLocked ? <button type="button" className="mpin-button admin-student-module-action" disabled={busy !== null} onClick={() => release(topic.id)}>
          {busy === topic.id ? "Membuka..." : "Buka Topik"}
        </button> : <span className="admin-student-module-action" aria-label={`Status akses: ${status}`}>{status === "Selesai" ? "Selesai" : "Sudah terbuka"}</span>}
      </article>;
    })}
    {notice ? <p className="mpin-message" role="status">{notice}</p> : null}
    {error ? <p className="mpin-error" role="alert">{error}</p> : null}
  </div>;
}
