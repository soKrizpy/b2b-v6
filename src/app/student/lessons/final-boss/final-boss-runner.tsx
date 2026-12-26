"use client";

import Link from "next/link";
import { useState } from "react";
import type { FinalBossAttempt, FinalBossQuestion } from "@/lib/lesson-engine/final-boss";
import { FINAL_BOSS_MAX_ATTEMPTS, FINAL_BOSS_QUESTION_COUNT } from "@/lib/constants/curriculum";
import { MissionCelebration } from "@/components/ui/studio-illustrations";

type Result = {
  attemptNumber: number;
  score: number;
  bestScore: number;
  correctCount: number;
  totalQuestions: number;
};

function motivationCopy(score: number) {
  if (score >= 85) {
    return "Luar biasa! Kamu berhasil menaklukkan Final Boss modul ini dengan gemilang!";
  }
  if (score >= 65) {
    return "Bagus sekali! Kamu sudah menguasai banyak konsep dari modul ini. Teruslah berkarya!";
  }
  return "Hebat sudah berani menyelesaikan tantangan terakhir! Kamu bisa meninjau kembali topik-topik modul ini kapan saja.";
}

export default function FinalBossRunner({
  title,
  questions,
  initialAttempts,
}: {
  title: string;
  questions: FinalBossQuestion[];
  initialAttempts: FinalBossAttempt[];
}) {
  const [attempts, setAttempts] = useState(initialAttempts);
  const [answers, setAnswers] = useState<Array<number | null>>(Array(FINAL_BOSS_QUESTION_COUNT).fill(null));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const question = questions[questionIndex];
  const answeredCount = answers.filter((answer) => answer !== null).length;
  const remainingAttempts = Math.max(0, FINAL_BOSS_MAX_ATTEMPTS - attempts.length);
  const exhausted = attempts.length >= FINAL_BOSS_MAX_ATTEMPTS;

  function startSecondAttempt() {
    setAnswers(Array(FINAL_BOSS_QUESTION_COUNT).fill(null));
    setQuestionIndex(0);
    setResult(null);
    setMessage("");
  }

  async function submitExam() {
    if (answeredCount !== FINAL_BOSS_QUESTION_COUNT || busy) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/student/lessons/final-boss/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Hasil ujian belum dapat disimpan.");
      const nextResult: Result = {
        attemptNumber: Number(data.attemptNumber),
        score: Number(data.score),
        bestScore: Number(data.bestScore),
        correctCount: Number(data.correctCount),
        totalQuestions: FINAL_BOSS_QUESTION_COUNT,
      };
      setResult(nextResult);
      setAttempts((current) => [
        ...current,
        {
          attemptNumber: nextResult.attemptNumber,
          score: nextResult.score,
          bestScore: nextResult.bestScore,
          correctCount: nextResult.correctCount,
          totalQuestions: FINAL_BOSS_QUESTION_COUNT,
          submittedAt: String(data.submittedAt),
        },
      ]);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Yuk coba kirim ujian sekali lagi.");
    } finally {
      setBusy(false);
    }
  }

  if (questions.length !== FINAL_BOSS_QUESTION_COUNT) {
    return <section className="final-boss-panel">Materi ujian belum siap. Silakan hubungi Tutor.</section>;
  }

  return (
    <section className="final-boss-panel">
      <div className="final-boss-progress">
        <span>
          PERTANYAAN {questionIndex + 1} / {FINAL_BOSS_QUESTION_COUNT}
        </span>
        <span>
          {answeredCount} dijawab · Sisa kesempatan: {remainingAttempts} dari {FINAL_BOSS_MAX_ATTEMPTS}
        </span>
      </div>
      <div className="final-boss-track">
        <span style={{ width: `${(answeredCount / FINAL_BOSS_QUESTION_COUNT) * 100}%` }} />
      </div>

      {result ? (
        <div>
          <MissionCelebration
            title={result.score >= 85 ? "Juara! Final Boss Ditaklukkan" : "Hebat! Kamu Menuntaskan Final Boss"}
            subtitle={`Skor percobaan ${result.attemptNumber}: ${result.score}/100 · Nilai terbaik: ${result.bestScore}/100`}
          />
          <p className="mpin-eyebrow">HASIL FINAL BOSS · PERCOBAAN {result.attemptNumber}</p>
          <div className="final-boss-result-score">{result.score}/100</div>
          <p>{motivationCopy(result.score)}</p>
          <p>
            Kamu menjawab benar {result.correctCount} dari {FINAL_BOSS_QUESTION_COUNT} pertanyaan.
          </p>
          <p>
            Nilai terbaikmu: <strong>{result.bestScore}/100</strong>.
          </p>
          <div className="final-boss-actions">
            {attempts.length < FINAL_BOSS_MAX_ATTEMPTS ? (
              <button className="final-boss-button" type="button" onClick={startSecondAttempt}>
                Gunakan kesempatan kedua ({remainingAttempts} tersisa)
              </button>
            ) : (
              <p>Kedua kesempatan sudah digunakan. Nilai terbaik tersimpan sebagai hasil Final Boss-mu.</p>
            )}
            <Link className="final-boss-button secondary" href="/student/lessons">
              Kembali ke Peta Petualangan
            </Link>
          </div>
        </div>
      ) : exhausted ? (
        <div>
          <MissionCelebration
            title="Misi Ujian Akhir Selesai"
            subtitle={`Nilai terbaikmu: ${Math.max(...attempts.map((attempt) => attempt.bestScore))}/100`}
          />
          <p className="mpin-eyebrow">UJIAN SELESAI</p>
          <h2>Kedua kesempatan sudah digunakan.</h2>
          <p>{motivationCopy(Math.max(...attempts.map((attempt) => attempt.bestScore)))}</p>
          <p>
            Nilai terbaikmu: <strong>{Math.max(...attempts.map((attempt) => attempt.bestScore))}/100</strong>.
          </p>
          <ol>
            {attempts.map((attempt) => (
              <li key={attempt.attemptNumber}>
                Percobaan {attempt.attemptNumber}: {attempt.score}/100
              </li>
            ))}
          </ol>
          <div className="final-boss-actions">
            <Link className="final-boss-button" href="/student/lessons">
              Kembali ke Peta Petualangan
            </Link>
            <Link className="final-boss-button secondary" href="/student">
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      ) : (
        <>
          <p className="mpin-eyebrow">{title}</p>
          <h2 className="final-boss-question">
            {questionIndex + 1}. {question.questionText}
          </h2>
          <div className="final-boss-options">
            {question.options.map((option, index) => (
              <label
                className={answers[questionIndex] === index ? "final-boss-option is-selected" : "final-boss-option"}
                key={index}
              >
                <input
                  type="radio"
                  name={`final-boss-${question.id}`}
                  checked={answers[questionIndex] === index}
                  onChange={() =>
                    setAnswers((current) =>
                      current.map((value, position) => (position === questionIndex ? index : value)),
                    )
                  }
                />
                <span>
                  {String.fromCharCode(65 + index)}. {option}
                </span>
              </label>
            ))}
          </div>
          <div className="final-boss-actions">
            <button
              className="final-boss-button secondary"
              type="button"
              disabled={questionIndex === 0}
              onClick={() => setQuestionIndex((index) => index - 1)}
            >
              ← Sebelumnya
            </button>
            {questionIndex < FINAL_BOSS_QUESTION_COUNT - 1 ? (
              <button
                className="final-boss-button"
                type="button"
                disabled={answers[questionIndex] === null}
                onClick={() => setQuestionIndex((index) => index + 1)}
              >
                Berikutnya →
              </button>
            ) : (
              <button
                className="final-boss-button"
                type="button"
                disabled={answeredCount !== FINAL_BOSS_QUESTION_COUNT || busy}
                onClick={submitExam}
              >
                {busy ? "Menyimpan hasil..." : "Kirim Ujian"}
              </button>
            )}
          </div>
          {message && (
            <p className="final-boss-message" role="status">
              {message}
            </p>
          )}
          <p className="final-boss-message">
            Kesempatan tersisa: {remainingAttempts} dari {FINAL_BOSS_MAX_ATTEMPTS}. Jawaban tersimpan saat ujian
            dikirim.
          </p>
        </>
      )}
    </section>
  );
}
