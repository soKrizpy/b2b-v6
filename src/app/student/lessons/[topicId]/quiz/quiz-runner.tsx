"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { QUIZ_MAX_ATTEMPTS, QUIZ_QUESTION_COUNT } from "@/lib/constants/curriculum";
import { MissionCelebration } from "@/components/ui/studio-illustrations";

type Question = { id: number; question: string; options: string[] };
type Attempt = { attemptNumber: number; score: number; submittedAt: string };
type Feedback = { isCorrect: boolean; correctAnswer: string; explanation: string; nextToken: string | null };
type ResumableFeedback = Omit<Feedback, "nextToken"> & { questionIndex: number };
type Result = {
  attemptNumber: number;
  score: number;
  submittedAt: string;
  quizVersion: number | null;
  questions: Array<{ id: number; question: string; options: unknown[]; explanation: string }>;
};
type Props = {
  topic: { id: number; title: string };
  questions: Question[];
  attempts: Attempt[];
  bestScore: number | null;
  feedbackToken: string | null;
  questionIndex: number;
  savedAnswers: number[];
  resumeFeedback: ResumableFeedback | null;
};

export default function QuizRunner({
  topic,
  questions,
  attempts: initialAttempts,
  bestScore: initialBestScore,
  feedbackToken: initialFeedbackToken,
  questionIndex: initialQuestionIndex,
  savedAnswers: initialSavedAnswers,
  resumeFeedback: initialResumeFeedback,
}: Props) {
  const [attempts, setAttempts] = useState(initialAttempts);
  const [bestScore, setBestScore] = useState(initialBestScore);
  const [answers, setAnswers] = useState<Array<number | null>>(
    Array.from({ length: QUIZ_QUESTION_COUNT }, (_, index) =>
      Number.isInteger(initialSavedAnswers[index]) ? initialSavedAnswers[index] : null,
    ),
  );
  const [questionIndex, setQuestionIndex] = useState(initialResumeFeedback?.questionIndex ?? initialQuestionIndex);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(
    initialResumeFeedback ? { ...initialResumeFeedback, nextToken: initialFeedbackToken } : null,
  );
  const [feedbackToken, setFeedbackToken] = useState<string | null>(initialFeedbackToken);
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const submitLock = useRef(false);
  const router = useRouter();
  const [message, setMessage] = useState("");

  const attemptCount = attempts.length;
  const remainingAttempts = Math.max(0, QUIZ_MAX_ATTEMPTS - attemptCount);
  const currentQuestion = questions[questionIndex];
  const answeredCount = answers.filter((answer) => answer !== null).length;
  const allQuestionsAnswered = answeredCount === QUIZ_QUESTION_COUNT;

  function beginSecondAttempt() {
    setAnswers(Array(QUIZ_QUESTION_COUNT).fill(null));
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setFeedback(null);
    setResult(null);
    setMessage("");
  }

  async function submitCurrentAnswer() {
    if (selectedAnswer === null || !currentQuestion || feedback) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(`/api/student/lessons/${topic.id}/quiz/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionIndex, answerIndex: selectedAnswer, feedbackToken }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Jawaban belum dapat diperiksa.");
      setAnswers((current) => current.map((value, index) => (index === questionIndex ? selectedAnswer : value)));
      setFeedback(data.feedback as Feedback);
      setFeedbackToken(data.feedback.nextToken ?? null);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Yuk coba kirim jawabanmu lagi.");
    } finally {
      setBusy(false);
    }
  }

  function goToNextQuestion() {
    if (!feedback) return;
    setQuestionIndex((index) => index + 1);
    setSelectedAnswer(null);
    setFeedback(null);
    setMessage("");
  }

  async function finishQuiz() {
    if (!allQuestionsAnswered || busy || submitLock.current) return;
    submitLock.current = true;
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(`/api/student/lessons/${topic.id}/quiz/attempts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const data = await response.json();
      if (!response.ok) {
        // The server may already have saved this attempt (for example if the response was lost).
        // Reload server state so the page shows the saved attempts instead of a stale 0-used view.
        setMessage(data.error || "Jawaban belum dapat dikirim.");
        router.refresh();
        return;
      }
      const attemptResult = data.result as Result;
      setResult(attemptResult);
      setAttempts((current) => [
        ...current,
        {
          attemptNumber: Number(data.attemptNumber),
          score: Number(data.score),
          submittedAt: attemptResult.submittedAt,
        },
      ]);
      setBestScore(Number(data.bestScore));
      setFeedbackToken(data.nextFeedbackToken ?? null);
    } catch {
      setMessage("Yuk coba selesaikan Kuis sekali lagi.");
      router.refresh();
    } finally {
      setBusy(false);
      submitLock.current = false;
    }
  }

  const panel: React.CSSProperties = {
    padding: 20,
    border: "1px solid var(--v6-color-border, var(--border, #e5e7eb))",
    borderRadius: 16,
    background: "var(--v6-color-surface, var(--card, #fff))",
  };
  const button: React.CSSProperties = {
    padding: "12px 16px",
    minHeight: 48,
    minWidth: 48,
    border: "1px solid var(--v6-color-border-strong, var(--border, #d1d5db))",
    borderRadius: 14,
    cursor: "pointer",
    background: "var(--v6-color-surface, var(--card, #fff))",
    color: "var(--v6-color-text, inherit)",
    fontWeight: 700,
  };

  return (
    <main className="page student-quiz">
      <Link className="student-quiz-back" href="/student/lessons">
        ← Kembali ke Peta Petualangan
      </Link>
      <header className="student-quiz-header">
        <p className="mpin-eyebrow">BITS2BYTES · KUIS RESMI</p>
        <h1 style={{ fontSize: 28, margin: "6px 0" }}>{topic.title}</h1>
        <p style={{ color: "var(--v6-color-text-muted, #5E6B64)" }}>
          {QUIZ_QUESTION_COUNT} pertanyaan · Satu per satu · Maksimal {QUIZ_MAX_ATTEMPTS} kesempatan.
        </p>
      </header>

      <section className="student-quiz-summary" style={{ ...panel, marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <span>
            Sisa kesempatan: <strong>{remainingAttempts}</strong> dari {QUIZ_MAX_ATTEMPTS} (terpakai {attemptCount}/
            {QUIZ_MAX_ATTEMPTS})
          </span>
          <span>
            Nilai terbaik: <strong>{bestScore === null ? "Belum ada" : `${bestScore}/100`}</strong>
          </span>
        </div>
        {attempts.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <strong>Riwayat percobaan</strong>
            <ul>
              {attempts.map((attempt) => (
                <li key={attempt.attemptNumber}>
                  Percobaan {attempt.attemptNumber}: {attempt.score}/100
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {result ? (
        <section className="student-quiz-panel" style={panel}>
          <MissionCelebration
            title={result.score >= 80 ? "Luar Biasa! Kuis Tuntas dengan Gemilang" : "Hebat! Kamu Berhasil Menyelesaikan Kuis"}
            subtitle={`Skor percobaan ${result.attemptNumber}: ${result.score}/100 · Nilai terbaik: ${bestScore}/100`}
          />
          <p className="mpin-eyebrow">HASIL PERCOBAAN {result.attemptNumber}</p>
          <h2 style={{ fontSize: 32, margin: "6px 0" }}>{result.score}/100</h2>
          <p>
            Nilai terbaikmu saat ini: <strong>{bestScore}/100</strong>.{" "}
            {result.score >= 80
              ? "Hebat sekali! Pemahamanmu sudah sangat mantap."
              : "Bagus! Kamu sudah berani mencoba dan menyelesaikan Kuis."}
          </p>
          <h3>Ringkasan pembahasan</h3>
          <p>Setiap jawaban dan penjelasan sudah ditampilkan langsung setelah kamu mengirimkannya.</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
            {attemptCount < QUIZ_MAX_ATTEMPTS ? (
              <button type="button" onClick={beginSecondAttempt} className="v6-btn v6-btn--primary">
                Gunakan kesempatan kedua ({remainingAttempts} tersisa)
              </button>
            ) : (
              <p style={{ margin: 0, width: "100%" }}>
                Kedua kesempatan sudah digunakan. Nilai terbaikmu akan ditampilkan di Parent Hub!
              </p>
            )}
            <Link className="v6-btn v6-btn--secondary" href="/student/lessons">
              Kembali ke Peta Petualangan
            </Link>
          </div>
        </section>
      ) : attemptCount >= QUIZ_MAX_ATTEMPTS ? (
        <section className="student-quiz-panel" style={panel}>
          <h2>Kesempatan Kuis sudah selesai</h2>
          <p>
            Nilai terbaikmu adalah <strong>{bestScore}/100</strong>. Hebat sudah menuntaskan evaluasi topik ini! Kamu
            tetap dapat membuka kembali materi untuk belajar ulang.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
            <Link className="v6-btn v6-btn--primary" href="/student/lessons">
              Kembali ke Peta Petualangan →
            </Link>
            <Link className="v6-btn v6-btn--secondary" href={`/student/lessons/${topic.id}`}>
              Pelajari Ulang Materi
            </Link>
          </div>
        </section>
      ) : currentQuestion && feedback ? (
        <section
          className="student-quiz-panel"
          style={{
            ...panel,
            background: feedback.isCorrect
              ? "var(--v6-color-success-soft, #dcfce7)"
              : "var(--v6-color-encourage-soft, #fef3c7)",
            borderColor: feedback.isCorrect
              ? "var(--v6-color-success-border, #86efac)"
              : "var(--v6-color-encourage-border, #fcd34d)",
            color: feedback.isCorrect
              ? "var(--v6-color-success-text, #14532d)"
              : "var(--v6-color-encourage-text, #78350f)",
          }}
        >
          <p className="mpin-eyebrow">
            PEMBAHASAN {questionIndex + 1} DARI {QUIZ_QUESTION_COUNT}
          </p>
          <h3>{currentQuestion.question}</h3>
          <p>
            Jawabanmu: <strong>{currentQuestion.options[answers[questionIndex] ?? -1] ?? "—"}</strong>
          </p>
          <strong>
            {feedback.isCorrect ? "Benar! Hebat!" : "Belum tepat, tidak apa-apa! Yuk pelajari bersama."}
          </strong>
          <p>
            Jawaban yang benar: <strong>{feedback.correctAnswer}</strong>
          </p>
          <p style={{ lineHeight: 1.6 }}>{feedback.explanation}</p>
          <button type="button" style={button} onClick={goToNextQuestion}>
            {questionIndex < QUIZ_QUESTION_COUNT - 1
              ? "Lanjut ke pertanyaan berikutnya →"
              : "Lihat penyelesaian Kuis →"}
          </button>
        </section>
      ) : allQuestionsAnswered ? (
        <section className="student-quiz-panel" style={panel}>
          <p className="mpin-eyebrow">SEMUA PERTANYAAN SELESAI</p>
          <h2>Hebat! Kamu sudah menjawab {QUIZ_QUESTION_COUNT} pertanyaan.</h2>
                    <button
            type="button"
            style={{
              ...button,
              marginTop: 12,
              background: "var(--v6-color-primary-btn, #1573E2)",
              color: "var(--v6-color-on-primary, #ffffff)",
              border: 0,
            }}
            disabled={busy}
            onClick={finishQuiz}
          >
            {busy ? "Menyimpan hasil..." : "Selesaikan Kuis"}
          </button>
        </section>
      ) : currentQuestion ? (
        <section className="student-quiz-panel" style={panel}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <h2 style={{ marginTop: 0 }}>
              Pertanyaan {questionIndex + 1} dari {QUIZ_QUESTION_COUNT}
            </h2>
            <span>
              {answeredCount}/{QUIZ_QUESTION_COUNT} dijawab
            </span>
          </div>
          <div
            style={{
              height: 8,
              background: "var(--muted, #e5e7eb)",
              borderRadius: 99,
              overflow: "hidden",
              marginBottom: 18,
            }}
          >
            <div
              style={{
                width: `${((questionIndex + (feedback ? 1 : 0)) / QUIZ_QUESTION_COUNT) * 100}%`,
                height: "100%",
                background: "var(--v6-color-primary, #1d4ed8)",
              }}
            />
          </div>
          <h3 style={{ margin: "4px 0 16px", fontSize: 20 }}>{currentQuestion.question}</h3>
          <div style={{ display: "grid", gap: 10 }}>
            {currentQuestion.options.map((option, optionIndex) => (
              <label
                className="student-quiz-option"
                key={optionIndex}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  minHeight: 48,
                  padding: 14,
                  border: "1px solid var(--border, #e5e7eb)",
                  borderRadius: 12,
                  cursor: feedback ? "default" : "pointer",
                  opacity: feedback && selectedAnswer !== optionIndex ? 0.65 : 1,
                }}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion.id}`}
                  disabled={!!feedback || busy}
                  checked={selectedAnswer === optionIndex}
                  onChange={() => setSelectedAnswer(optionIndex)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>

          <button
            type="button"
            style={{
              ...button,
              marginTop: 18,
              background: "var(--v6-color-primary-btn, #1573E2)",
              color: "var(--v6-color-on-primary, #ffffff)",
              border: 0,
            }}
            disabled={selectedAnswer === null || busy}
            onClick={submitCurrentAnswer}
          >
            {busy ? "Memeriksa jawaban..." : "Kirim Jawaban"}
          </button>
        </section>
      ) : null}
      {message && (
        <p
          role="status"
          style={{
            marginTop: 14,
            padding: 14,
            borderRadius: 12,
            background: "var(--v6-color-encourage-soft, #fef3c7)",
            border: "1px solid var(--v6-color-encourage-border, #fcd34d)",
            color: "var(--v6-color-encourage-text, #78350f)",
            fontWeight: 600,
          }}
        >
          {message}
        </p>
      )}
    </main>
  );
}
