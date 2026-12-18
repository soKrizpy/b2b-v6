import React from "react";

export function StudioEmptyIllustration({
  variant = "generic",
}: {
  variant?: "schedule" | "reports" | "modules" | "certificates" | "generic";
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 120 92"
      fill="none"
    >
      {/* Isometric shadow base */}
      <ellipse cx="60" cy="78" rx="44" ry="8" fill="currentColor" opacity="0.08" />
      {/* Low-poly floating platform */}
      <polygon points="22,56 60,40 98,56 60,72" fill="var(--v6-color-primary-soft, #dbeafe)" />
      <polygon points="22,56 60,72 60,79 22,63" fill="var(--v6-color-border-strong, #94a3b8)" opacity="0.45" />
      <polygon points="98,56 60,72 60,79 98,63" fill="var(--v6-color-border-strong, #64748b)" opacity="0.6" />

      {variant === "schedule" ? (
        <>
          {/* Calendar diorama block */}
          <rect x="40" y="24" width="40" height="32" rx="6" fill="var(--v6-color-surface, #ffffff)" stroke="var(--v6-color-primary, #1677E8)" strokeWidth="2.4" />
          <path d="M40 34h40" stroke="var(--v6-color-primary, #1677E8)" strokeWidth="2.4" />
          <rect x="48" y="18" width="5" height="10" rx="2.5" fill="var(--v6-color-secondary, #087F78)" />
          <rect x="67" y="18" width="5" height="10" rx="2.5" fill="var(--v6-color-secondary, #087F78)" />
          <circle cx="52" cy="44" r="3" fill="var(--v6-color-primary, #1677E8)" />
          <rect x="59" y="42" width="14" height="4" rx="2" fill="var(--v6-color-border-strong, #94a3b8)" />
        </>
      ) : variant === "reports" ? (
        <>
          {/*Clipboard & Star*/}
          <rect x="42" y="20" width="36" height="38" rx="6" fill="var(--v6-color-surface, #ffffff)" stroke="var(--v6-color-secondary, #087F78)" strokeWidth="2.4" />
          <rect x="52" y="15" width="16" height="8" rx="4" fill="var(--v6-color-secondary, #087F78)" />
          <rect x="49" y="32" width="22" height="3.5" rx="1.75" fill="var(--v6-color-border-strong, #94a3b8)" />
          <rect x="49" y="40" width="16" height="3.5" rx="1.75" fill="var(--v6-color-border-strong, #94a3b8)" />
          <polygon points="81,22 83.5,27.5 89.5,28 85,32 86.5,38 81,34.8 75.5,38 77,32 72.5,28 78.5,27.5" fill="var(--v6-color-star-filled, #A77B13)" />
        </>
      ) : (
        <>
          {/* Creative studio coding cube */}
          <polygon points="60,18 80,29 60,40 40,29" fill="var(--v6-color-primary, #1677E8)" />
          <polygon points="40,29 60,40 60,60 40,49" fill="var(--v6-color-secondary, #087F78)" />
          <polygon points="80,29 60,40 60,60 80,49" fill="var(--v6-color-primary-hover, #1573E2)" />
          <polygon points="86,16 88,21 93,23 88,25 86,30 84,25 79,23 84,21" fill="var(--v6-color-star-filled, #A77B13)" />
        </>
      )}
    </svg>
  );
}

export function StudentHeroCompanionSvg() {
  return (
    <svg
      className="student-hero-companion"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 112 112"
      fill="none"
    >
      {/* Soft architectural halo */}
      <circle cx="56" cy="56" r="46" fill="currentColor" opacity="0.12" />
      <circle cx="56" cy="56" r="34" fill="currentColor" opacity="0.10" />
      {/* Flat-shaded low-poly rocket / coding badge */}
      <polygon points="56,16 74,44 56,52" fill="currentColor" opacity="0.92" />
      <polygon points="56,16 38,44 56,52" fill="currentColor" opacity="0.68" />
      <polygon points="38,44 56,52 56,78 42,72" fill="currentColor" opacity="0.82" />
      <polygon points="74,44 56,52 56,78 70,72" fill="currentColor" opacity="0.96" />
      <circle cx="56" cy="48" r="8" fill="#FFFFFF" opacity="0.92" />
      <circle cx="56" cy="48" r="4" fill="#0F172A" opacity="0.88" />
      {/* Left/right fins */}
      <polygon points="42,60 28,74 42,74" fill="currentColor" opacity="0.72" />
      <polygon points="70,60 84,74 70,74" fill="currentColor" opacity="0.86" />
      {/* Spark stars */}
      <polygon points="24,28 26.5,33 31.5,35.5 26.5,38 24,43 21.5,38 16.5,35.5 21.5,33" fill="currentColor" opacity="0.85" />
      <polygon points="88,24 90,28 94,30 90,32 88,36 86,32 82,30 86,28" fill="currentColor" opacity="0.75" />
    </svg>
  );
}

export function MissionCelebration({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="studio-celebration" role="status" aria-live="polite">
      <svg
        className="studio-celebration-sparks"
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 400 80"
        preserveAspectRatio="none"
      >
        <polygon className="studio-celebration-spark" points="28,16 32,24 24,24" fill="var(--v6-color-primary, #1677E8)" opacity="0.35" />
        <rect className="studio-celebration-spark" x="92" y="10" width="7" height="7" rx="1.5" transform="rotate(24 95 13)" fill="var(--v6-color-star-filled, #A77B13)" opacity="0.4" />
        <circle className="studio-celebration-spark" cx="220" cy="14" r="4" fill="var(--v6-color-secondary, #087F78)" opacity="0.35" />
        <polygon className="studio-celebration-spark" points="315,12 319,20 311,20" fill="var(--v6-color-star-filled, #A77B13)" opacity="0.4" />
        <rect className="studio-celebration-spark" x="364" y="48" width="8" height="8" rx="2" transform="rotate(-18 368 52)" fill="var(--v6-color-primary, #1677E8)" opacity="0.32" />
      </svg>
      <svg
        className="studio-celebration-icon"
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 56 56"
        fill="none"
      >
        <circle cx="28" cy="28" r="24" fill="var(--v6-color-success, #16A34A)" opacity="0.16" />
        <polygon
          points="28,10 33.4,20.8 45.4,22.5 36.7,31 38.8,43 28,37.3 17.2,43 19.3,31 10.6,22.5 22.6,20.8"
          fill="var(--v6-color-star-filled, #A77B13)"
        />
        <circle cx="43" cy="15" r="3" fill="var(--v6-color-success, #16A34A)" />
      </svg>
      <div className="studio-celebration-copy">
        <strong>{title}</strong>
        {subtitle ? <span>{subtitle}</span> : null}
      </div>
    </div>
  );
}
