"use client";

import { useState } from "react";
import Link from "next/link";
import type { StudentEnrolledModule, EnrolledModuleTopic } from "@/lib/student/enrolled-modules";
import type { StudentQuestNode } from "@/lib/lesson-engine/quest-map";
import { SCRATCH_BEGINNER_MODULE_ID, SCRATCH_BEGINNER_TOTAL_TOPICS } from "@/lib/constants/curriculum";
import { StudioEmptyIllustration } from "@/components/ui/studio-illustrations";

const labels: Record<EnrolledModuleTopic["state"], string> = {
  locked: "Terkunci",
  available: "Siap dimulai",
  in_progress: "Sedang dikerjakan",
  completed: "Selesai",
};

const artworkPaths = [
  "M13 16h18v18H13z M37 16h18v18H37z M25 40h18v16H25z",
  "M36 9v46 M13 32h46 M36 9l-7 8m7-8 7 8M59 32l-8-7m8 7-8 7M36 55l-7-8m7 8 7-8",
  "M19 56V12m2 4c13-9 19 8 34-1v23c-15 9-21-8-34 1",
  "M13 15h30v39H13z M23 15v39m10-39v39m10-25 8-7 7 8-8 7",
  "M13 28h9l13-11v30L22 36h-9z M44 25c5 4 5 10 0 14m5-21c10 8 10 20 0 28",
  "M36 10v12M36 22v12M17 34h38M17 34v10m38-10v10M8 44h18v12H8zM46 44h18v12H46z",
  "M36 8l8 17 19 3-14 13 4 19-17-9-17 9 4-19L9 28l19-3z",
  "M12 12h44v44H12z M24 24h1m22 0h1M35 35h1M24 46h1m22 0h1",
  "M25 23a16 16 0 0 0 0 22m22-22a16 16 0 0 1 0 22M17 15a27 27 0 0 0 0 38m38-38a27 27 0 0 1 0 38M36 39v16",
  "M10 18h29v34H10z M25 10h29v34H25z M33 21h13m-13 7h13",
  "M31 14a15 15 0 1 0 0 30 15 15 0 0 0 0-30m11 26 13 13",
  "M15 11h38v46H15z M23 25l4 4 7-8m6 4h8m-25 15 4 4 7-8m6 4h8",
  "M36 22v15l10 6M29 8h14m-7 0v6M36 14a22 22 0 1 0 0 44 22 22 0 0 0 0-44",
  "M11 42h13v13H11z M27 30h13v25H27z M43 15h13v40H43z M14 32l12-9 10 3 14-15",
  "M36 9a25 25 0 1 0 0 50 25 25 0 0 0 0-50m0 9a16 16 0 1 0 0 32 16 16 0 0 0 0-32m0 10a6 6 0 1 0 0 12 6 6 0 0 0 0-12",
  "M22 12h28v13a14 14 0 0 1-28 0V12z M22 18H12v5a10 10 0 0 0 11 10m27-15h10v5a10 10 0 0 1-11 10M36 39v11m-10 5h20",
];

function TopicArtwork({ index }: { index: number }) {
  return (
    <span className="quest-topic-card-art" data-topic-art={index} aria-hidden="true">
      <svg viewBox="0 0 72 72" fill="none" focusable="false">
        <path d={artworkPaths[index % artworkPaths.length]} stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        {index === 7 ? <g fill="currentColor"><circle cx="24" cy="24" r="3" /><circle cx="47" cy="24" r="3" /><circle cx="36" cy="35" r="3" /><circle cx="24" cy="46" r="3" /><circle cx="47" cy="46" r="3" /></g> : null}
        {index === 6 ? <path d="M36 8l8 17 19 3-14 13 4 19-17-9-17 9 4-19L9 28l19-3z" fill="currentColor" fillOpacity=".13" /> : null}
      </svg>
    </span>
  );
}

function TopicCard({ topic, index, canNavigate, moduleTitle, isNextStep }: {
  topic: EnrolledModuleTopic | StudentQuestNode;
  index: number;
  canNavigate: boolean;
  moduleTitle: string;
  isNextStep: boolean;
}) {
  const state = topic.state;
  const topicNumber = String(index + 1).padStart(2, "0");
  const actionLabel = state === "completed" ? "Main lagi" : state === "in_progress" ? "Lanjutkan misi" : state === "available" ? "Ayo mulai" : "Menunggu tutor";
  const content = (
    <>
      <span className="quest-topic-card-top">
        <span className="quest-topic-card-kicker">MISI {topicNumber}</span>
        <span className={`quest-topic-card-status quest-topic-card-status-${state}`}>{labels[state]}</span>
      </span>
      <span className="quest-topic-card-main">
        <TopicArtwork index={index} />
        <span className="quest-topic-card-copy">
          <strong>{topic.title}</strong>
          <small>{moduleTitle}</small>
        </span>
      </span>
      <span className="quest-topic-card-footer">
        <strong>{actionLabel}</strong>
        <span className="quest-topic-card-arrow" aria-hidden="true">
          {state === "locked" ? (
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
              <rect x="5" y="10" width="14" height="11" rx="3" stroke="currentColor" strokeWidth="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : "→"}
        </span>
      </span>
    </>
  );
  const className = ["quest-topic-card", `quest-topic-card-${state}`, isNextStep ? "quest-topic-card-current" : ""].filter(Boolean).join(" ");
  const accessibleName = `Topik ${index + 1}: ${topic.title}, ${labels[state]}`;
  return canNavigate && state !== "locked"
    ? <Link className={className} href={`/student/lessons/${topic.id}`} aria-label={accessibleName}>{content}</Link>
    : <div className={className} aria-label={accessibleName} aria-disabled="true">{content}</div>;
}

export default function QuestMapPanel({ modules, questNodes, finalBossUnlocked }: {
  modules: StudentEnrolledModule[];
  questNodes: StudentQuestNode[];
  finalBossUnlocked: boolean;
}) {
  const activeModule = modules.find((module) => module.status === "active") ?? null;
  const [selectedId, setSelectedId] = useState("");
  const selected = modules.find((module) => module.id === selectedId) ?? activeModule ?? modules[0] ?? null;
  const isScratchBeginner = Number(selected?.id) === SCRATCH_BEGINNER_MODULE_ID;
  const topics: Array<EnrolledModuleTopic | StudentQuestNode> =
    selected?.id === activeModule?.id && questNodes.length ? questNodes : selected?.topics ?? [];
  const nextTopic = topics.find((topic) => topic.state === "in_progress") ?? topics.find((topic) => topic.state === "available");
  const progressPercent = selected?.progressPercent ?? 0;

  return (
    <section className="quest-map-panel quest-map-card-layout quest-map-panel-adventure" aria-labelledby="quest-map-panel-title">
      <div className="quest-map-panel-top">
        <div>
          <p className="mpin-eyebrow">PETUALANGANMU DIMULAI DI SINI</p>
          <h2 id="quest-map-panel-title">Pilih Misi</h2>
          <p>Selesaikan satu misi, lalu lanjutkan ke petualangan berikutnya. Kamu pasti bisa!</p>
        </div>
        {modules.length > 1 ? (
          <label className="quest-map-module-picker" htmlFor="quest-map-module-select">
            Pilih petualangan
            <select id="quest-map-module-select" value={selected?.id ?? ""} onChange={(event) => setSelectedId(event.target.value)}>
              {modules.map((module) => <option key={module.id} value={module.id}>{module.title}{module.status === "paused" ? " · Dijeda" : ""}</option>)}
            </select>
          </label>
        ) : null}
      </div>

      {selected ? (
        <div className="quest-adventure-progress" aria-label={`Progres ${selected.title}: ${selected.completedCount} dari ${selected.totalTopics} misi selesai`}>
          <div className="quest-adventure-progress-top">
            <div>
              <span className="quest-adventure-progress-kicker">PETUALANGAN AKTIF</span>
              <strong>{selected.title}</strong>
            </div>
            <span className="quest-adventure-progress-percent">{progressPercent}%</span>
          </div>
          <div className="quest-adventure-progress-track" role="progressbar" aria-label="Progres petualangan" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progressPercent}>
            <span style={{ width: `${progressPercent}%` }} />
          </div>
          <div className="quest-adventure-progress-bottom">
            <small>{selected.completedCount} dari {selected.totalTopics} misi selesai</small>
            <small>{selected.totalTopics - selected.completedCount} misi lagi menuju Final Boss</small>
          </div>
        </div>
      ) : null}

      {modules.length > 0 ? (
        selected?.status === "paused" ? (
          <>
            <div className="quest-map-empty studio-empty-state">
              <StudioEmptyIllustration variant="modules" />
              <h3>Petualangan sedang istirahat</h3>
              <p>Tutor atau Admin perlu mengaktifkan kembali modul ini sebelum kamu bisa melanjutkan.</p>
            </div>
            {topics.length > 0 ? (
              <div className="quest-topic-card-grid" role="list" aria-label={`Daftar misi ${selected.title} yang dijeda`}>
                {topics.map((topic, index) => <div role="listitem" key={topic.id}><TopicCard topic={topic} index={index} canNavigate={false} moduleTitle={selected.title} isNextStep={false} /></div>)}
              </div>
            ) : null}
          </>
        ) : topics.length === 0 ? (
          <div className="quest-map-empty studio-empty-state">
            <StudioEmptyIllustration variant="modules" />
            <h3>Misi sedang disiapkan</h3>
            <p>Belum ada misi yang bisa dimainkan. Coba cek lagi nanti bersama tutormu.</p>
          </div>
        ) : (
          <>
            <div className="quest-topic-list-heading">
              <div>
                <p className="mpin-eyebrow">PETA MISI</p>
                <h3>{selected?.title}</h3>
                <p>{topics.length} misi seru untuk kamu selesaikan</p>
              </div>
              <span className="quest-topic-count">{topics.length} MISI</span>
            </div>
            <div className="quest-topic-card-grid" role="list" aria-label={`Daftar misi ${selected?.title}`}>
              {topics.map((topic, index) => (
                <div role="listitem" key={topic.id}>
                  <TopicCard topic={topic} index={index} canNavigate={selected?.status === "active"} moduleTitle={selected?.title ?? "Petualangan"} isNextStep={topic.id === nextTopic?.id} />
                </div>
              ))}
            </div>
            {isScratchBeginner ? (
              <div className={`quest-final-boss-card ${finalBossUnlocked && selected?.status === "active" ? "is-unlocked" : "is-locked"}`}>
                <span aria-hidden="true">
                  {finalBossUnlocked && selected?.status === "active" ? (
                    <svg width="36" height="36" viewBox="0 0 28 28" fill="none">
                      <path d="M8 5h12v6a6 6 0 0 1-12 0V5Z" fill="var(--v6-color-star-filled, #A77B13)" />
                      <path d="M8 7H5a2 2 0 0 0 0 4h3M20 7h3a2 2 0 0 1 0 4h-3M14 17v4M10 23h8" stroke="var(--v6-color-star-filled, #A77B13)" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg width="36" height="36" viewBox="0 0 28 28" fill="none">
                      <rect x="6" y="12" width="16" height="11" rx="3" fill="var(--v6-color-text-muted, #5E6B64)" opacity="0.22" stroke="var(--v6-color-text-muted, #5E6B64)" strokeWidth="2" />
                      <path d="M10 12V9a4 4 0 0 1 8 0v3" stroke="var(--v6-color-text-muted, #5E6B64)" strokeWidth="2" strokeLinecap="round" />
                      <circle cx="14" cy="17.5" r="1.5" fill="var(--v6-color-text-muted, #5E6B64)" />
                    </svg>
                  )}
                </span>
                <div>
                  <strong>Final Boss</strong>
                  <small>{finalBossUnlocked && selected?.status === "active" ? "Keren! Tantangan terakhir sudah terbuka." : `Selesaikan semua ${SCRATCH_BEGINNER_TOTAL_TOPICS} misi untuk membuka tantangan terakhir.`}</small>
                </div>
                {finalBossUnlocked && selected?.status === "active" ? <Link href="/student/lessons/final-boss">Hadapi tantangan <span aria-hidden="true">→</span></Link> : null}
              </div>
            ) : null}
          </>
        )
      ) : (
        <div className="quest-map-empty studio-empty-state">
          <StudioEmptyIllustration variant="modules" />
          <h3>Petualangan belum tersedia</h3>
          <p>Modul belajar akan muncul di sini setelah Admin menyiapkannya.</p>
        </div>
      )}
    </section>
  );
}
