"use client";

import { useState, type ReactNode } from "react";

type Slide = { section: string; title: string; content: ReactNode };
type Props = { slides: Slide[] };

export default function StaffTopicPreviewSlides({ slides }: Props) {
  const [index, setIndex] = useState(0);
  const active = slides[index];

  if (!slides.length) {
    return <p className="tutor-dashboard-empty">Belum ada konten untuk dipratinjau.</p>;
  }

  return (
    <section className="staff-preview-deck" aria-label="Slide pratinjau materi">
      <div className="staff-preview-deck-progress">
        <div className="staff-preview-deck-meta">
          <span>{active.section}</span>
          <strong>Slide {index + 1} dari {slides.length}</strong>
        </div>
        <div className="staff-preview-deck-track" role="progressbar" aria-label="Progres slide" aria-valuemin={1} aria-valuemax={slides.length} aria-valuenow={index + 1}>
          <span style={{ width: ((index + 1) / slides.length) * 100 + "%" }} />
        </div>
        <div className="staff-preview-deck-dots" aria-label="Posisi slide">
          {slides.map((slide, slideIndex) => (
            <button
              key={slideIndex}
              type="button"
              className={slideIndex === index ? "is-active" : slideIndex < index ? "is-done" : ""}
              aria-label={`Buka slide ${slideIndex + 1}: ${slide.title}`}
              aria-current={slideIndex === index ? "step" : undefined}
              onClick={() => setIndex(slideIndex)}
            />
          ))}
        </div>
      </div>

      <article className="staff-preview-slide" key={index}>
        <p className="mpin-eyebrow">{active.section.toUpperCase()}</p>
        <h2>{active.title}</h2>
        <div className="staff-preview-slide-content">{active.content}</div>
      </article>

      <nav className="staff-preview-deck-nav" aria-label="Navigasi slide">
        <button type="button" className="v6-btn v6-btn--secondary" disabled={index === 0} onClick={() => setIndex((value) => Math.max(0, value - 1))}>
          ← Sebelumnya
        </button>
        <button type="button" className="v6-btn v6-btn--primary" disabled={index === slides.length - 1} onClick={() => setIndex((value) => Math.min(slides.length - 1, value + 1))}>
          Berikutnya →
        </button>
      </nav>
    </section>
  );
}
