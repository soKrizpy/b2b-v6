"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { StudentEnrolledModule, EnrolledModuleTopic } from "@/lib/student/enrolled-modules";
import type { StudentQuestNode } from "@/lib/lesson-engine/quest-map";
import { SCRATCH_BEGINNER_MODULE_ID, SCRATCH_BEGINNER_TOTAL_TOPICS } from "@/lib/constants/curriculum";
import { StudioEmptyIllustration } from "@/components/ui/studio-illustrations";

const labels: Record<EnrolledModuleTopic["state"], string> = {
  locked: "Terkunci",
  available: "Terbuka",
  in_progress: "Sedang dikerjakan",
  completed: "Selesai",
};

function TopicCard({ topic, index, canNavigate, moduleTitle }: {
  topic: EnrolledModuleTopic | StudentQuestNode;
  index: number;
  canNavigate: boolean;
  moduleTitle: string;
}) {
  const state = topic.state;
  const topicNumber = String(index + 1).padStart(2, "0");
  const actionLabel = state === "completed" ? "Pelajari Lagi" : state === "in_progress" ? "Lanjutkan Topik" : state === "available" ? "Mulai Topik" : "Menunggu Tutor";
  const content = (
    <>
      <span className="quest-topic-card-top">
        <span className="quest-topic-card-kicker">{moduleTitle} · TOPIK {topicNumber}</span>
        <span className={`quest-topic-card-status quest-topic-card-status-${state}`}>{labels[state]}</span>
      </span>
      <span className="quest-topic-card-main">
        <span className="quest-topic-card-number" aria-hidden="true">{state === "completed" ? "✓" : topicNumber}</span>
        <span className="quest-topic-card-copy">
          <strong>{topic.title}</strong>
          <small>Pelajari materi, ikuti latihan, dan buat proyek untuk topik ini.</small>
        </span>
      </span>
      <span className="quest-topic-card-footer">
        <strong>{actionLabel}</strong>
        <span className="quest-topic-card-arrow" aria-hidden="true">{state === "locked" ? "🔒" : "→"}</span>
      </span>
    </>
  );
  const className = `quest-topic-card quest-topic-card-${state}`;
  const accessibleName = `Topik ${index + 1}: ${topic.title}, ${labels[state]}`;
  return canNavigate && state !== "locked" ? (
    <Link className={className} href={`/student/lessons/${topic.id}`} aria-label={accessibleName}>{content}</Link>
  ) : (
    <div className={className} aria-label={accessibleName} aria-disabled="true">{content}</div>
  );
}

export default function QuestMapPanel({ modules, questNodes, finalBossUnlocked }: {
  modules: StudentEnrolledModule[];
  questNodes: StudentQuestNode[];
  finalBossUnlocked: boolean;
}) {
  const activeModules = useMemo(() => modules.filter((module) => module.status === "active"), [modules]);
  const [selectedId, setSelectedId] = useState("");
  const selected = modules.find((module) => module.id === selectedId) ?? activeModules[0] ?? modules[0] ?? null;
  const isScratchBeginner = Number(selected?.id) === SCRATCH_BEGINNER_MODULE_ID;
  const topics: Array<EnrolledModuleTopic | StudentQuestNode> =
    selected?.id === modules.find((module) => module.status === "active")?.id && questNodes.length
      ? questNodes
      : selected?.topics ?? [];

  return (
    <section className="quest-map-panel quest-map-card-layout" aria-labelledby="quest-map-panel-title">
      <div className="quest-map-panel-top">
        <div>
          <p className="mpin-eyebrow">PERJALANAN BELAJARMU</p>
          <h2 id="quest-map-panel-title">Quest Map</h2>
          <p>Pilih topik untuk melanjutkan petualangan coding-mu. Topik yang sudah terbuka bisa dikunjungi kembali kapan saja.</p>
        </div>
        {modules.length > 0 ? (
          <label className="quest-map-module-picker" htmlFor="quest-map-module-select">
            Pilih modul
            <select id="quest-map-module-select" value={selected?.id ?? ""} onChange={(event) => setSelectedId(event.target.value)}>
              {modules.map((module) => (
                <option key={module.id} value={module.id}>{module.title}{module.status === "paused" ? " · Pause" : ""}</option>
              ))}
            </select>
          </label>
        ) : null}
      </div>

      {modules.length > 0 ? (
        <>
          {selected ? (
            <div className="quest-map-dialog-summary">
              <div><strong>{selected.title}</strong><span>{selected.status === "active" ? "● Aktif" : "Ⅱ Pause"}</span></div>
              <div className="quest-enrollment-progress"><span style={{ width: `${selected.progressPercent}%` }} /></div>
              <small>{selected.completedCount} dari {selected.totalTopics} topik selesai · {selected.progressPercent}%</small>
            </div>
          ) : null}

          {selected?.status === "paused" ? (
            <>
              <div className="quest-map-empty studio-empty-state">
                <StudioEmptyIllustration variant="modules" />
                <h3>Modul sedang dijeda</h3>
                <p>Topik dapat dilihat, tetapi belum bisa dibuka sampai Admin atau Tutor mengaktifkan kembali modul ini.</p>
              </div>
              {topics.length > 0 ? (
                <div className="quest-topic-card-grid" role="list" aria-label={`Daftar topik ${selected.title} (dijeda)`}>
                  {topics.map((topic, index) => (
                    <div role="listitem" key={topic.id}>
                      <TopicCard topic={topic} index={index} canNavigate={false} moduleTitle={selected.title} />
                    </div>
                  ))}
                </div>
              ) : null}
            </>
          ) : topics.length === 0 ? (
            <div className="quest-map-empty studio-empty-state">
              <StudioEmptyIllustration variant="modules" />
              <h3>Belum ada topik</h3>
              <p>Topik akan muncul di sini setelah tersedia untuk modul ini.</p>
            </div>
          ) : (
            <>
              <div className="quest-topic-list-heading">
                <div>
                  <p className="mpin-eyebrow">DAFTAR TOPIK</p>
                  <h3>{selected?.title}</h3>
                  <p>{topics.length} topik pembelajaran</p>
                </div>
                <div className="quest-map-legend">
                  <span><i className="is-available" /> Terbuka</span>
                  <span><i className="is-progress" /> Berjalan</span>
                  <span><i className="is-completed" /> Selesai</span>
                  <span><i className="is-locked" /> Terkunci</span>
                </div>
              </div>
              <div className="quest-topic-card-grid" role="list" aria-label={`Daftar topik ${selected?.title}`}>
                {topics.map((topic, index) => (
                  <div role="listitem" key={topic.id}>
                    <TopicCard topic={topic} index={index} canNavigate={selected?.status === "active"} moduleTitle={selected?.title ?? "Modul"} />
                  </div>
                ))}
              </div>
              {isScratchBeginner ? (
                <div className={`quest-final-boss-card ${finalBossUnlocked && selected?.status === "active" ? "is-unlocked" : "is-locked"}`}>
                  <span aria-hidden="true">
                    {finalBossUnlocked && selected?.status === "active" ? (
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <path d="M8 5h12v6a6 6 0 0 1-12 0V5Z" fill="var(--v6-color-star-filled, #A77B13)" />
                        <path d="M8 7H5a2 2 0 0 0 0 4h3M20 7h3a2 2 0 0 1 0 4h-3M14 17v4M10 23h8" stroke="var(--v6-color-star-filled, #A77B13)" strokeWidth="2.2" strokeLinecap="round" />
                      </svg>
                    ) : (
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <rect x="6" y="12" width="16" height="11" rx="3" fill="var(--v6-color-text-muted, #5E6B64)" opacity="0.22" stroke="var(--v6-color-text-muted, #5E6B64)" strokeWidth="2" />
                        <path d="M10 12V9a4 4 0 0 1 8 0v3" stroke="var(--v6-color-text-muted, #5E6B64)" strokeWidth="2" strokeLinecap="round" />
                        <circle cx="14" cy="17.5" r="1.5" fill="var(--v6-color-text-muted, #5E6B64)" />
                      </svg>
                    )}
                  </span>
                  <div>
                    <strong>Final Boss</strong>
                    <small>{finalBossUnlocked && selected?.status === "active"
                      ? "Ujian akhir modul sudah terbuka."
                      : `Selesaikan seluruh ${SCRATCH_BEGINNER_TOTAL_TOPICS} topik untuk membuka ujian akhir.`}</small>
                  </div>
                  {finalBossUnlocked && selected?.status === "active" ? (
                    <Link href="/student/lessons/final-boss">Mulai ujian <span aria-hidden="true">→</span></Link>
                  ) : null}
                </div>
              ) : null}
            </>
          )}
        </>
      ) : (
        <div className="quest-map-empty studio-empty-state">
          <StudioEmptyIllustration variant="modules" />
          <h3>Belum ada modul</h3>
          <p>Modul akan muncul setelah Admin menambahkan modul untukmu.</p>
        </div>
      )}
    </section>
  );
}
