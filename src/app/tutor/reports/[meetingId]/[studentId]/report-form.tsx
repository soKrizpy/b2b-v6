"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge, StarRating } from "@/components/ui";
import { formatJakartaDateTime } from "@/lib/date-format";

const COMPETENCY_PRESETS = [
  "Logika Sekuensial",
  "Loop & Pengulangan",
  "Kondisi & Percabangan",
  "Gerak & Koordinat",
  "Debugging Mandiri",
  "Kreativitas Proyek",
] as const;

const ratingItems = [
  { key: "participation", label: "Keaktifan", description: "Aktif mengikuti sesi, bertanya, dan terlibat dalam kegiatan." },
  { key: "problem_solving", label: "Pemecahan Masalah", description: "Memahami masalah, mencoba solusi, dan memperbaiki kesalahan." },
  { key: "understanding", label: "Pemahaman Materi", description: "Memahami konsep dan materi yang dipelajari." },
  { key: "creativity", label: "Kreativitas", description: "Mengembangkan ide dan mengeksplorasi cara membuat karya." },
  { key: "independence", label: "Kemandirian", description: "Mengerjakan tantangan tanpa selalu bergantung pada tutor." },
] as const;

type RatingKey = (typeof ratingItems)[number]["key"];
type Ratings = Record<RatingKey, number>;

type ProjectReview = { decision: "approved" | "revision_requested"; feedback: string; reviewed_at: string; reviewed_by?: string } | null;
type ProjectHistoryRow = {
  id: string; version: number; submission_url: string | null; submission_note: string | null;
  submitted_at: string; review: ProjectReview;
};
type Props = {
  meeting: { id: number; title: string; date: string };
  student: { id: string; name: string };
  topic: { id: number; title: string; order: number };
  report: {
    taught_content: string; competencies?: unknown; evaluation?: unknown; tutor_note?: string;
    status: string; version: number; submitted_at: string | null;
  } | null;
  submission: { submission_url: string | null; submission_note: string | null; status: string; submitted_at: string } | null;
  projectHistory: ProjectHistoryRow[];
  reflection: { learnedToday: string; favoritePart: string; difficultPart: string; updatedAt: string | null } | null;
  reflectionStorageReady: boolean;
};

function parseInitialCompetencies(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.filter((item): item is string => typeof item === "string").map((item) => item.trim()).filter(Boolean);
  }
  if (raw && typeof raw === "object" && Array.isArray((raw as { items?: unknown }).items)) {
    return ((raw as { items: unknown[] }).items)
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

export default function TutorReportForm({ meeting, student, topic, report: initialReport, submission, projectHistory: initialProjectHistory, reflection, reflectionStorageReady }: Props) {
  const initialEvaluation = initialReport?.evaluation && typeof initialReport.evaluation === "object"
    ? initialReport.evaluation as Partial<Ratings>
    : {};
  const [ratings, setRatings] = useState<Ratings>({
    participation: Number(initialEvaluation.participation) || 0,
    problem_solving: Number(initialEvaluation.problem_solving) || 0,
    understanding: Number(initialEvaluation.understanding) || 0,
    creativity: Number(initialEvaluation.creativity) || 0,
    independence: Number(initialEvaluation.independence) || 0,
  });
  const [competencies, setCompetencies] = useState<string[]>(() => parseInitialCompetencies(initialReport?.competencies));
  const [customCompetency, setCustomCompetency] = useState("");
  const [taughtContent, setTaughtContent] = useState(initialReport?.taught_content ?? "");
  const [tutorNote, setTutorNote] = useState(initialReport?.tutor_note ?? "");
  const [status, setStatus] = useState(initialReport?.status ?? "missing");
  const [version, setVersion] = useState(initialReport?.version ?? 0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [projectHistory, setProjectHistory] = useState<ProjectHistoryRow[]>(initialProjectHistory ?? []);
  const [reviewFeedback, setReviewFeedback] = useState("");
  const [reviewBusy, setReviewBusy] = useState(false);
  const latestProject = projectHistory[projectHistory.length - 1] ?? null;

  function toggleCompetency(label: string) {
    setCompetencies((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : current.length < 20 ? [...current, label] : current,
    );
  }

  function addCustomCompetency() {
    const trimmed = customCompetency.trim();
    if (!trimmed || competencies.includes(trimmed) || competencies.length >= 20) return;
    setCompetencies((current) => [...current, trimmed]);
    setCustomCompetency("");
  }

  async function submitProjectReview(decision: "approved" | "revision_requested") {
    if (!latestProject || reviewBusy || reviewFeedback.trim().length < 5) return;
    setReviewBusy(true); setMessage(""); setIsError(false);
    try {
      const response = await fetch(`/api/tutor/reports/${meeting.id}/${student.id}/review`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionVersionId: latestProject.id, decision, feedback: reviewFeedback.trim() }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Penilaian belum dapat disimpan.");
      const review = { decision, feedback: reviewFeedback.trim(), reviewed_at: new Date().toISOString() } as const;
      setProjectHistory((rows) => rows.map((row) => row.id === latestProject.id ? { ...row, review } : row));
      setMessage(decision === "approved" ? "Proyek berhasil disetujui." : "Permintaan revisi berhasil dikirim kepada siswa.");
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "Penilaian belum dapat disimpan.");
    } finally { setReviewBusy(false); }
  }

  async function saveDraft(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setMessage(""); setIsError(false);
    try {
      const response = await fetch(`/api/tutor/reports/${meeting.id}/${student.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taughtContent, competencies, evaluation: ratings, tutorNote }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Draf belum dapat disimpan.");
      setStatus("draft"); setVersion(result.version);
      setMessage("Draf laporan tersimpan.");
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "Terjadi kesalahan.");
    } finally { setBusy(false); }
  }

  async function submitReport() {
    setBusy(true); setMessage(""); setIsError(false);
    try {
      const response = await fetch(`/api/tutor/reports/${meeting.id}/${student.id}/submit`, { method: "POST" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Laporan belum dapat dikirim.");
      setStatus("submitted"); setVersion(result.version ?? version);
      setMessage("Laporan berhasil dikirim. Kuis siswa dapat dibuka sesuai aturan Lesson Engine.");
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "Terjadi kesalahan.");
    } finally { setBusy(false); }
  }

  const fieldStyle: React.CSSProperties = { display: "grid", gap: 7, marginBottom: 18 };
  const controlStyle: React.CSSProperties = {
    width: "100%", padding: 12, borderRadius: 9,
    border: "1px solid var(--border, #d1d5db)",
    background: "var(--card, #fff)", color: "inherit",
  };
  const ratedValues = ratingItems.map(({ key }) => ratings[key]).filter((score) => score >= 1 && score <= 5);
  const averageRating = ratedValues.length
    ? Math.round((ratedValues.reduce((sum, score) => sum + score, 0) / ratedValues.length) * 10) / 10
    : null;
  const completeRatings = ratingItems.every(({ key }) => ratings[key] >= 1 && ratings[key] <= 5);
  const canSubmit = Boolean(completeRatings && tutorNote.trim().length > 0 && status !== "submitted");

  return (
    <main className="page" style={{ maxWidth: 900, margin: "0 auto", padding: "28px 18px" }}>
      <Link href="/tutor/reports" className="tutor-class-back">← Kembali ke daftar laporan</Link>
      <header style={{ margin: "20px 0" }}>
        <p className="mpin-eyebrow">BITS2BYTES · LAPORAN SESI TUTOR</p>
        <h1 style={{ fontSize: 28, margin: "6px 0" }}>{student.name}</h1>
        <p>{topic.title} · {meeting.title}</p>
        <div className="flex flex-wrap items-center gap-3 my-2">
          <StarRating value={averageRating} label={`Rata-rata penilaian ${student.name}`} />
          {competencies.map((item) => (
            <Badge key={item} tone="secondary">{item}</Badge>
          ))}
        </div>
        <p style={{ color: "var(--v6-color-text-muted, #5E6B64)", fontSize: 13 }}>
          {formatJakartaDateTime(meeting.date)} · Versi {version} · Status: {status === "submitted" ? "Terkirim" : status === "draft" ? "Draft" : "Belum dibuat"}
        </p>
      </header>

      <section style={{ padding: 18, border: "1px solid var(--border, #e5e7eb)", borderRadius: 14, marginBottom: 18 }}>
        <h2 style={{ marginTop: 0 }}>Bukti proyek utama</h2>
        {latestProject || submission ? <>
          <p><strong>Versi {latestProject?.version ?? 1}</strong> · {formatJakartaDateTime(latestProject?.submitted_at ?? submission!.submitted_at)}</p>
          {(latestProject?.submission_url ?? submission?.submission_url) && <p><a href={(latestProject?.submission_url ?? submission?.submission_url)!} target="_blank" rel="noreferrer">Buka tautan proyek siswa</a></p>}
          {(latestProject?.submission_note ?? submission?.submission_note) && <p style={{ whiteSpace: "pre-wrap" }}>{latestProject?.submission_note ?? submission?.submission_note}</p>}
          <small>Pengumpulan: {submission?.status ?? "submitted"}</small>
        </> : <p>Belum ada proyek yang dikumpulkan. Pengumpulan proyek bersifat opsional dan tidak menghalangi pengiriman laporan sesi.</p>}
        {projectHistory.length > 0 && <details style={{ marginTop: 14 }}>
          <summary style={{ cursor: "pointer", fontWeight: 700 }}>Riwayat pengumpulan dan review ({projectHistory.length})</summary>
          <ol style={{ paddingLeft: 22, display: "grid", gap: 10 }}>
            {projectHistory.map((item) => <li key={item.id}>
              <strong>Versi {item.version}</strong> · {formatJakartaDateTime(item.submitted_at)}
              {item.review && <p style={{ margin: "4px 0", whiteSpace: "pre-wrap" }}>
                {item.review.decision === "approved" ? "Disetujui" : "Perlu revisi"} — {item.review.feedback}
              </p>}
            </li>)}
          </ol>
        </details>}
      </section>

      <section aria-label="Refleksi Siswa" style={{ padding: 18, border: "1px solid var(--border, #e5e7eb)", borderRadius: 14, marginBottom: 18 }}>
        <h2 style={{ marginTop: 0 }}>Refleksi Siswa</h2>
        <p style={{ color: "var(--v6-color-text-muted, #5E6B64)", fontSize: 13 }}>
          Jawaban siswa ditampilkan apa adanya dan hanya dapat dibaca oleh Tutor pada sesi ini.
        </p>
        {!reflectionStorageReady ? (
          <p role="status">Penyimpanan refleksi belum tersedia pada lingkungan ini.</p>
        ) : (
          <div style={{ display: "grid", gap: 14 }}>
            {([
              ["Apa hal baru yang kamu pelajari hari ini?", reflection?.learnedToday],
              ["Bagian mana yang paling kamu sukai?", reflection?.favoritePart],
              ["Bagian mana yang masih terasa sulit?", reflection?.difficultPart],
            ] as const).map(([question, answer]) => (
              <div key={question} style={{ padding: 14, borderRadius: 12, background: "var(--v6-color-surface-muted, var(--muted, #f8fafc))" }}>
                <strong>{question}</strong>
                <p style={{ margin: "8px 0 0", whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
                  {answer?.trim() ? answer : "Belum dijawab."}
                </p>
              </div>
            ))}
            {reflection?.updatedAt && <small style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>Terakhir disimpan: {formatJakartaDateTime(reflection.updatedAt)}</small>}
          </div>
        )}
      </section>

      <form onSubmit={saveDraft} style={{ padding: 20, border: "1px solid var(--border, #e5e7eb)", borderRadius: 14 }}>
        <h2 style={{ marginTop: 0 }}>Penilaian Perkembangan Siswa</h2>
        <p style={{ color: "var(--v6-color-text-muted, #5E6B64)", fontSize: 13 }}>Pilih 1–5 bintang berdasarkan perilaku yang benar-benar diamati selama sesi, bukan perbandingan dengan siswa lain.</p>
        {ratingItems.map(({ key, label, description }) => (
          <fieldset key={key} style={{ border: 0, borderTop: "1px solid var(--border, #e5e7eb)", padding: "14px 0", margin: 0 }}>
            <legend style={{ fontWeight: 700, padding: "0 0 6px" }}>{label}</legend>
            <p style={{ fontSize: 13, color: "var(--v6-color-text-muted, #5E6B64)", margin: "0 0 8px" }}>{description}</p>
            <div role="radiogroup" aria-label={label} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={ratings[key] === value}
                  aria-label={`${value} dari 5 bintang`}
                  disabled={busy || status === "submitted"}
                  onClick={() => setRatings((current) => ({ ...current, [key]: value }))}
                  style={{
                    minWidth: 48, minHeight: 48,
                    border: "1px solid var(--border, #d1d5db)", borderRadius: 8,
                    padding: "6px 10px", background: ratings[key] >= value ? "var(--v6-color-surface-muted, var(--muted, #f3f4f6))" : "transparent",
                    color: ratings[key] >= value ? "var(--v6-color-star-filled, #FACC15)" : "transparent", WebkitTextStroke: "1px var(--v6-color-star-outline, #A16207)", fontSize: 24, cursor: "pointer",
                  }}
                >★</button>
              ))}
              <small style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>{ratings[key] ? `${ratings[key]}/5` : "Belum dinilai"}</small>
            </div>
          </fieldset>
        ))}

        <fieldset style={{ border: 0, borderTop: "1px solid var(--border, #e5e7eb)", padding: "14px 0", margin: 0 }}>
          <legend style={{ fontWeight: 700, padding: "0 0 6px" }}>Kompetensi yang Terlihat</legend>
          <p style={{ fontSize: 13, color: "var(--v6-color-text-muted, #5E6B64)", margin: "0 0 10px" }}>Pilih kompetensi yang tampak pada sesi ini agar muncul di daftar laporan.</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {Array.from(new Set([...COMPETENCY_PRESETS, ...competencies])).map((item) => {
              const active = competencies.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleCompetency(item)}
                  disabled={busy || status === "submitted"}
                  className={active ? "mpin-button" : "mpin-button mpin-button-secondary"}
                >
                  {active ? <><span aria-hidden="true">✓ </span>{item}</> : item}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              maxLength={80}
              value={customCompetency}
              onChange={(event) => setCustomCompetency(event.target.value)}
              disabled={busy || status === "submitted"}
              placeholder="Tambah kompetensi lain..."
              style={{ ...controlStyle, width: "auto", flex: "1 1 220px" }}
            />
            <button type="button" className="mpin-button mpin-button-secondary" onClick={addCustomCompetency} disabled={busy || status === "submitted" || !customCompetency.trim()}>
              Tambah Chip
            </button>
          </div>
        </fieldset>

        <label style={fieldStyle}>
          <strong>Materi dan aktivitas yang diajarkan (opsional)</strong>
          <textarea rows={3} maxLength={4000} value={taughtContent} onChange={(event) => setTaughtContent(event.target.value)} disabled={busy || status === "submitted"} style={controlStyle} />
        </label>

        <label style={fieldStyle}>
          <strong>Catatan Tutor</strong>
          <span style={{ fontSize: 13, color: "var(--v6-color-text-muted, #5E6B64)" }}>Tuliskan kalimat positif, personal, dan membangun berdasarkan pengamatan selama sesi.</span>
          <textarea
            rows={4} maxLength={2000} required value={tutorNote}
            onChange={(event) => setTutorNote(event.target.value)}
            disabled={busy || status === "submitted"}
            placeholder="Contoh: Joni menunjukkan rasa ingin tahu yang baik dan berani mencoba beberapa solusi saat menemukan kesulitan..."
            style={controlStyle}
          />
        </label>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button type="submit" disabled={busy || status === "submitted"} className="mpin-button">{busy ? "Menyimpan..." : "Simpan Draf"}</button>
          <button type="button" disabled={busy || !canSubmit || status === "submitted"} onClick={submitReport} className="mpin-button mpin-button-secondary">Kirim Laporan</button>
        </div>
        {status === "submitted" ? (
          <p role="status" style={{ fontSize: 13, color: "var(--v6-color-text-muted, #5E6B64)" }}>Laporan terkirim. Formulir ini hanya dapat dibaca.</p>
        ) : !canSubmit ? (
          <p style={{ fontSize: 13, color: "var(--v6-color-text-muted, #5E6B64)" }}>Lengkapi 5 bintang dan Catatan Tutor untuk mengirim.</p>
        ) : null}
      </form>

      {latestProject && status === "submitted" && !latestProject.review && (
        <section style={{ padding: 20, border: "1px solid var(--border, #e5e7eb)", borderRadius: 14, marginTop: 18 }}>
          <h2 style={{ marginTop: 0 }}>Review proyek siswa · Versi {latestProject.version}</h2>
          <p style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>Pilih keputusan berdasarkan hasil karya. Umpan balik wajib ditulis secara spesifik, positif, dan membantu siswa memahami langkah perbaikannya.</p>
          <label style={{ display: "grid", gap: 7, marginBottom: 14 }}>
            <strong>Catatan untuk siswa</strong>
            <textarea rows={4} maxLength={3000} minLength={5} required value={reviewFeedback}
              onChange={(event) => setReviewFeedback(event.target.value)}
              placeholder="Contoh: Alur gerakan sudah berjalan baik. Coba rapikan urutan blok agar karakter berhenti tepat di garis akhir."
              style={{ width: "100%", padding: 12, borderRadius: 9, border: "1px solid var(--border, #d1d5db)", background: "var(--card, #fff)", color: "inherit" }} />
          </label>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button type="button" disabled={reviewBusy || reviewFeedback.trim().length < 5}
              onClick={() => submitProjectReview("revision_requested")} className="mpin-button mpin-button-secondary">
              {reviewBusy ? "Menyimpan..." : "Perlu Revisi"}
            </button>
            <button type="button" disabled={reviewBusy || reviewFeedback.trim().length < 5}
              onClick={() => submitProjectReview("approved")} className="mpin-button">
              {reviewBusy ? "Menyimpan..." : "Setujui Proyek"}
            </button>
          </div>
        </section>
      )}
      {latestProject?.review && (
        <section style={{ padding: 18, border: "1px solid var(--border, #e5e7eb)", borderRadius: 14, marginTop: 18 }}>
          <h2 style={{ marginTop: 0 }}>Keputusan terakhir</h2>
          <strong>{latestProject.review.decision === "approved" ? "Proyek disetujui" : "Revisi diminta"}</strong>
          <p style={{ whiteSpace: "pre-wrap" }}>{latestProject.review.feedback}</p>
          <small>{formatJakartaDateTime(latestProject.review.reviewed_at)}</small>
        </section>
      )}
      {message && (
        <p className={isError ? "mpin-error" : "mpin-message"} role={isError ? "alert" : "status"} style={{ marginTop: 16 }}>
          {message}
        </p>
      )}
      <p style={{ marginTop: 16, fontSize: 13, color: "var(--v6-color-text-muted, #5E6B64)" }}>
        Mengubah laporan yang sudah dikirim akan mengembalikannya menjadi draft sampai tutor mengirim ulang. Riwayat Quiz siswa tidak dihapus.
      </p>
    </main>
  );
}
