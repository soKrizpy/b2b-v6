"use client";

import { useState } from "react";
import Link from "next/link";
import type { StudentEnrolledModule, EnrolledModuleTopic } from "@/lib/student/enrolled-modules";

const labels: Record<EnrolledModuleTopic["state"], string> = {
  locked: "Terkunci",
  available: "Tersedia",
  in_progress: "Sedang dikerjakan",
  completed: "Selesai",
};

export default function ModuleEnrollmentPanel({ modules }: { modules: StudentEnrolledModule[] }) {
  const [selectedId, setSelectedId] = useState("");

  return (
    <section className="quest-module-panel" aria-labelledby="quest-module-panel-title">
      <div className="quest-module-panel-heading">
        <div>
          <p className="mpin-eyebrow">DAFTAR MODUL</p>
          <h2 id="quest-module-panel-title">Modul Saya</h2>
          <p>Semua modul yang ditugaskan untukmu, beserta status dan progresnya.</p>
        </div>
        <span>{modules.length} modul</span>
      </div>

      {modules.length ? (
        <div className="quest-enrollment-grid quest-module-inline-grid">
          {modules.map((module) => {
            const isExpanded = selectedId === module.id;
            const detailId = `module-topic-detail-${module.id}`;
            return (
              <div className="quest-enrollment-item" key={module.id}>
                <button
                  type="button"
                  className={
                    "quest-enrollment-card " +
                    (module.status === "paused" ? "is-paused " : "") +
                    (isExpanded ? "is-selected" : "")
                  }
                  onClick={() => setSelectedId(isExpanded ? "" : module.id)}
                  aria-expanded={isExpanded}
                  aria-controls={detailId}
                >
                  <span className="quest-enrollment-card-topline">
                    <span
                      className={
                        "quest-enrollment-status " + (module.status === "active" ? "is-active" : "is-paused")
                      }
                    >
                      {module.status === "active" ? "● Aktif" : "Ⅱ Pause"}
                    </span>
                    <span className="student-enrolled-module-label">
                      {isExpanded ? "TUTUP DETAIL" : "LIHAT TOPIK ↓"}
                    </span>
                  </span>
                  <h3 id={`module-card-title-${module.id}`}>{module.title}</h3>
                  <div
                    className="quest-enrollment-progress"
                    role="progressbar"
                    aria-label={"Progres " + module.title}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={module.progressPercent}
                  >
                    <span style={{ width: `${module.progressPercent}%` }} />
                  </div>
                  <span className="quest-enrollment-card-meta">
                    <span>
                      {module.completedCount} dari {module.totalTopics} topik selesai
                    </span>
                    <strong>{module.progressPercent}%</strong>
                  </span>
                </button>
                <div
                  id={detailId}
                  className="quest-module-topic-detail"
                  role="region"
                  aria-labelledby={`module-card-title-${module.id}`}
                  hidden={!isExpanded}
                >
                  <div className="quest-module-topic-heading">
                    <div>
                      <p className="mpin-eyebrow">DAFTAR TOPIK MODUL</p>
                      <h3>{module.title}</h3>
                      <p>
                        {module.status === "active" ? "Modul aktif" : "Modul sedang dijeda"} · {module.completedCount} dari{" "}
                        {module.totalTopics} topik selesai
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Tutup daftar topik ${module.title}`}
                      onClick={() => setSelectedId("")}
                    >
                      Tutup
                    </button>
                  </div>
                  <div className="module-topics-list">
                    {module.topics.length ? (
                      module.topics.map((topic, index) => {
                        const topicNumber = index + 1;
                        const canOpen =
                          module.status === "active" && topic.state !== "locked";
                        const row = (
                          <>
                            <span className="module-topic-number">
                              {topic.state === "completed" ? <span aria-hidden="true">✓</span> : topicNumber}
                            </span>
                            <span className="module-topic-copy">
                              <strong>{topic.title}</strong>
                              <small>Topik {topicNumber}</small>
                            </span>
                            <span className={"module-topic-state " + (topic.state === "completed" ? "is-completed" : "")}>
                              {labels[topic.state]}
                            </span>
                          </>
                        );
                        return canOpen ? (
                          <Link className="module-topic-row" href={`/student/lessons/${topic.id}`} key={topic.id}>
                            {row}
                          </Link>
                        ) : (
                          <div className="module-topic-row" key={topic.id}>
                            {row}
                          </div>
                        );
                      })
                    ) : (
                      <div className="module-topics-empty">Belum ada topik tersedia di modul ini.</div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="quest-enrollment-empty">
          Belum ada modul yang di-enroll untukmu. Modul akan muncul di sini setelah Admin menambahkannya.
        </div>
      )}
    </section>
  );
}
