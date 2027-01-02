"use client";


import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Topic = {
  id: number; title: string; description: string; orderIndex: number; engineTopicId: string;
  project: { title: string; description: string; instructions: string; referenceUrl: string };
};

export default function TopicEditor({ moduleTitle, topics, initialSelectedId, readOnly = false }: { moduleTitle: string; topics: Topic[]; initialSelectedId?: number; readOnly?: boolean }) {
  const router = useRouter();
  const [topicList, setTopicList] = useState<Topic[]>(topics);
  const [selectedId, setSelectedId] = useState(() => topics.some((topic) => topic.id === initialSelectedId) ? initialSelectedId! : topics[0]?.id ?? 0);
  const selected = topicList.find((topic) => topic.id === selectedId);
  const [title, setTitle] = useState(selected?.title ?? "");
  const [description, setDescription] = useState(selected?.description ?? "");
  const [projectTitle, setProjectTitle] = useState(selected?.project.title ?? "");
  const [projectDescription, setProjectDescription] = useState(selected?.project.description ?? "");
  const [projectInstructions, setProjectInstructions] = useState(selected?.project.instructions ?? "");
  const [referenceUrl, setReferenceUrl] = useState(selected?.project.referenceUrl ?? "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function choose(id: number) {
    const topic = topicList.find((item) => item.id === id);
    if (!topic) return;
    setSelectedId(id); setTitle(topic.title); setDescription(topic.description);
    setProjectTitle(topic.project.title); setProjectDescription(topic.project.description);
    setProjectInstructions(topic.project.instructions); setReferenceUrl(topic.project.referenceUrl);
    setMessage(""); setError("");
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!selected || busy) return;
    setBusy(true); setMessage(""); setError("");
    try {
      const response = await fetchWithAdminSessionRecovery(`/api/admin/lessons/${selected.id}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title, description,
          project: { title: projectTitle, description: projectDescription, instructions: projectInstructions, referenceUrl },
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Perubahan belum tersimpan.");
      setTopicList((current) =>
        current.map((item) =>
          item.id === selected.id
            ? {
                ...item,
                title: title.trim(),
                description: description.trim(),
                project: {
                  title: projectTitle.trim(),
                  description: projectDescription.trim(),
                  instructions: projectInstructions.trim(),
                  referenceUrl: referenceUrl.trim(),
                },
              }
            : item,
        ),
      );
      setMessage("Topik dan proyek berhasil disimpan.");
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Terjadi kesalahan.");
    } finally { setBusy(false); }
  }


  async function removeTopic() {
    if (!selected || busy) return;
    const confirmed = window.confirm(`Hapus topik "${selected.title}"? Jika topik memiliki riwayat belajar atau digunakan jadwal, sistem hanya akan mengarsipkannya. Tindakan ini tidak dapat dibatalkan dari halaman ini.`);
    if (!confirmed) return;
    setBusy(true); setMessage(""); setError("");
    try {
      const response = await fetchWithAdminSessionRecovery(`/api/admin/lessons/${selected.id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Topik belum dapat dihapus.");
      const remaining = topicList.filter((item) => item.id !== selected.id);
      setTopicList(remaining);
      if (remaining.length) choose(remaining[0].id);
      else setSelectedId(0);
      setMessage(result.message || (result.action === "archived" ? "Topik diarsipkan." : "Topik dihapus."));
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Terjadi kesalahan.");
    } finally { setBusy(false); }
  }

  const field: React.CSSProperties = { width: "100%", padding: 11, border: "1px solid var(--border, #d1d5db)", borderRadius: 9, background: "var(--card, #fff)" };
  if (!topicList.length) return <p>Belum ada topik yang dapat dikelola.</p>;
  return <div className="admin-topic-editor">
    <nav className="admin-topic-list" aria-label={`Pilih topik dalam modul ${moduleTitle}`}>
      <div className="admin-topic-list-heading"><strong>Daftar topik</strong><span>{topicList.length} bagian</span></div>
      {topicList.map((topic) => <button key={topic.id} type="button" onClick={() => choose(topic.id)}
        aria-pressed={selectedId === topic.id} className={selectedId === topic.id ? "is-selected" : ""}>
        <span className="admin-topic-number">{String(topic.orderIndex + 1).padStart(2, "0")}</span>
        <span className="admin-topic-title">{topic.title}</span>
      </button>)}
    </nav>
    {selected && readOnly && <section className="admin-topic-form admin-topic-readonly" aria-label="Detail topik read-only">
      <div><p className="mpin-eyebrow">TOPIK {selected.orderIndex + 1} · {selected.engineTopicId}</p><h2>Detail topik</h2></div>
      <p>{selected.description || "Belum ada deskripsi topik."}</p>
      <div><h3>Project Brief</h3>
        {selected.project.title ? <>
          <p><strong>{selected.project.title}</strong></p>
          {selected.project.description && <p>{selected.project.description}</p>}
          {selected.project.instructions && <p>{selected.project.instructions}</p>}
          {selected.project.referenceUrl && <p><a href={selected.project.referenceUrl} target="_blank" rel="noreferrer">Buka referensi proyek ↗</a></p>}
        </> : <p>Belum ada Project Brief.</p>}
      </div>
      <Link href={"/admin/lessons/" + selected.id + "/preview"} className="admin-topic-preview-link">Pratinjau Materi Lengkap ↗</Link>
      <p role="note">Modul ini ditampilkan dalam mode baca-saja. Penyuntingan konten dan tindakan hapus/arsip memerlukan otorisasi terpisah.</p>
    </section>}
    {selected && !readOnly && <form onSubmit={save} className="admin-topic-form">
      <div><p className="mpin-eyebrow">TOPIK {selected.orderIndex + 1} · {selected.engineTopicId}</p><h2>Edit topik</h2></div>
      <Link href={"/admin/lessons/" + selected.id + "/preview"} className="admin-topic-preview-link">Pratinjau Topik ↗</Link>
      <label>Judul topik<input required maxLength={160} value={title} onChange={(e) => setTitle(e.target.value)} style={field} /></label>
      <label>Deskripsi topik<textarea rows={3} maxLength={3000} value={description} onChange={(e) => setDescription(e.target.value)} style={field} /></label>
      <hr />
      <div><h2>Proyek</h2><p>Isi bagian ini jika topik memiliki proyek yang perlu dikerjakan siswa. Kosongkan judul untuk menghapus brief proyek.</p></div>
      <label>Nama proyek<input maxLength={160} value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} style={field} placeholder="Contoh: Buat Game Menangkap Apel" /></label>
      <label>Deskripsi proyek<textarea rows={3} maxLength={3000} value={projectDescription} onChange={(e) => setProjectDescription(e.target.value)} style={field} placeholder="Jelaskan hasil akhir yang harus dibuat siswa." /></label>
      <label>Instruksi pengerjaan<textarea rows={5} maxLength={6000} value={projectInstructions} onChange={(e) => setProjectInstructions(e.target.value)} style={field} placeholder="Tuliskan langkah, fitur wajib, dan kriteria hasil." /></label>
      <label>Tautan referensi (opsional)<input type="url" maxLength={2048} value={referenceUrl} onChange={(e) => setReferenceUrl(e.target.value)} style={field} placeholder="https://..." /></label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <button type="submit" disabled={busy} className="admin-topic-save">{busy ? "Memproses..." : "Simpan Perubahan"}</button>
        <button type="button" disabled={busy} onClick={removeTopic} className="admin-danger-outline-button">
          {busy ? "Memproses..." : "Hapus / Arsipkan Topik"}
        </button>
      </div>
      {error && <p className="mpin-error" role="alert">{error}</p>}
      {message && <p className="mpin-message" role="status" aria-live="polite">{message}</p>}
    </form>}
  </div>;
}
