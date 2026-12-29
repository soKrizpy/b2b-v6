"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge, StarRating } from "@/components/ui";

type ReportTarget = {
  meetingId: number | null;
  meetingTitle: string;
  meetingDate: string;
  studentId: string;
  studentName: string;
  topicId: number;
  topicTitle: string;
  topicOrder: number;
  reportStatus: string;
  reportVersion: number;
  competencies?: string[];
  averageRating?: number | null;
  hasSubmission: boolean;
  projectReviewStatus: string;
};

type Filter = "all" | "missing" | "drafts" | "reports" | "projects";

export default function TutorEvaluationWorkspace({ targets }: { targets: ReportTarget[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const counts = useMemo(() => ({
    all: targets.length,
    missing: targets.filter((target) => target.meetingId !== null && target.reportStatus !== "submitted" && target.reportStatus !== "draft").length,
    drafts: targets.filter((target) => target.meetingId !== null && target.reportStatus === "draft").length,
    reports: targets.filter((target) => target.meetingId !== null).length,
    projects: targets.filter((target) => target.hasSubmission || target.projectReviewStatus !== "not_submitted").length,
  }), [targets]);
  const visibleTargets = useMemo(() => targets.filter((target) => {
    if (filter === "missing") return target.meetingId !== null && target.reportStatus !== "submitted" && target.reportStatus !== "draft";
    if (filter === "drafts") return target.meetingId !== null && target.reportStatus === "draft";
    if (filter === "reports") return target.meetingId !== null;
    if (filter === "projects") return target.hasSubmission || target.projectReviewStatus !== "not_submitted";
    return true;
  }), [filter, targets]);

  return (
    <>
      <div className="tutor-evaluation-filters" role="group" aria-label="Filter evaluasi">
        <button type="button" aria-pressed={filter === "all"} className={filter === "all" ? "is-active" : ""} onClick={() => setFilter("all")}>
          Semua <span>{counts.all}</span>
        </button>
        <button type="button" aria-pressed={filter === "missing"} className={filter === "missing" ? "is-active" : ""} onClick={() => setFilter("missing")}>
          Belum Dilaporkan <span>{counts.missing}</span>
        </button>
        <button type="button" aria-pressed={filter === "drafts"} className={filter === "drafts" ? "is-active" : ""} onClick={() => setFilter("drafts")}>
          Draft <span>{counts.drafts}</span>
        </button>
        <button type="button" aria-pressed={filter === "reports"} className={filter === "reports" ? "is-active" : ""} onClick={() => setFilter("reports")}>
          Laporan Sesi <span>{counts.reports}</span>
        </button>
        <button type="button" aria-pressed={filter === "projects"} className={filter === "projects" ? "is-active" : ""} onClick={() => setFilter("projects")}>
          Review Proyek <span>{counts.projects}</span>
        </button>
      </div>
      {visibleTargets.length === 0 ? (
        <section className="tutor-reports-empty">
          <h2>{filter === "projects" ? "Belum ada proyek untuk direview" : "Belum ada laporan sesi"}</h2>
          <p>{filter === "projects" ? "Pengumpulan proyek siswa bimbinganmu akan muncul di sini." : "Sesi belajar dari modul yang aktif akan muncul di sini."}</p>
        </section>
      ) : (
        <section className="tutor-report-target-list" aria-live="polite">
          {visibleTargets.map((target) => {
            const competencies = target.competencies ?? [];
            return (
              <article key={target.meetingId + "-" + target.studentId + "-" + target.topicId} className="tutor-report-target">
                <div>
                  <p className="mpin-eyebrow">TOPIK {target.topicOrder} · {target.topicTitle}</p>
                  <h2>{target.studentName}</h2>
                  <p>{target.meetingTitle} · {new Date(target.meetingDate).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })} WIB</p>
                  <div className="flex flex-wrap items-center gap-2 my-2">
                    <StarRating value={target.averageRating} label={`Penilaian ${target.studentName}`} />
                    {competencies.length > 0 ? (
                      competencies.map((item) => (
                        <Badge key={item} tone="secondary">
                          {item}
                        </Badge>
                      ))
                    ) : (
                      <Badge tone="neutral">Belum ada kompetensi</Badge>
                    )}
                  </div>
                  <small>Laporan sesi: {target.reportStatus === "submitted" ? "Terkirim" : target.reportStatus === "draft" ? "Draft" : "Belum Dilaporkan"}</small>
                  <small>Pengumpulan proyek: {target.hasSubmission ? "Sudah dikumpulkan" : "Belum dikumpulkan"} · Review: {target.projectReviewStatus === "approved" ? "Disetujui" : target.projectReviewStatus === "revision_requested" ? "Perlu revisi" : target.projectReviewStatus === "waiting_for_session" ? "Menunggu sesi Tutor" : target.projectReviewStatus === "pending" ? "Menunggu penilaian" : "Belum ada pengumpulan"}</small>
                </div>
                {target.meetingId ? (
                  <Link href={"/tutor/reports/" + target.meetingId + "/" + target.studentId} prefetch className="mpin-button">
                    {target.reportStatus === "submitted" ? "Lihat / Edit Laporan" : "Buka Laporan"}
                  </Link>
                ) : (
                  <span aria-disabled="true" title="Penilaian proyek dibuka setelah sesi dan laporan Tutor dikirim" className="tutor-report-waiting">Menunggu sesi</span>
                )}
              </article>
            );
          })}
        </section>
      )}
    </>
  );
}
