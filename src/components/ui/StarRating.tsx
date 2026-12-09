export interface StarRatingProps {
  value: number | null | undefined;
  max?: number;
  label?: string;
  emptyText?: string;
  className?: string;
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      className={filled ? "v6-star-icon v6-star-icon--filled" : "v6-star-icon v6-star-icon--empty"}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M12 2.5l2.88 5.84 6.45.94-4.66 4.54 1.1 6.42L12 17.2l-5.77 3.04 1.1-6.42L2.67 9.28l6.45-.94L12 2.5z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarRating({
  value,
  max = 5,
  label,
  emptyText = "Belum dinilai",
  className,
}: StarRatingProps) {
  const safeMax = Number.isFinite(max) && max >= 1 ? Math.round(max) : 5;
  const isUnrated = value === null || value === undefined || !Number.isFinite(value) || value <= 0;

  if (isUnrated) {
    const ariaLabel = label ? `${label}: ${emptyText}` : emptyText;
    return (
      <span
        className={["v6-stars-unrated", className ?? ""].filter(Boolean).join(" ")}
        role="img"
        aria-label={ariaLabel}
      >
        {emptyText}
      </span>
    );
  }

  const clamped = Math.max(1, Math.min(Math.round(value), safeMax));
  const ariaLabel = label
    ? `${label}: ${clamped} dari ${safeMax} bintang`
    : `${clamped} dari ${safeMax} bintang`;

  return (
    <div
      className={["v6-stars", className ?? ""].filter(Boolean).join(" ")}
      role="img"
      aria-label={ariaLabel}
    >
      <span className="v6-stars-list" aria-hidden="true">
        {Array.from({ length: safeMax }, (_, index) => (
          <StarIcon key={index} filled={index < clamped} />
        ))}
      </span>
      <span className="v6-stars-score" aria-hidden="true">
        {clamped}/{safeMax}
      </span>
    </div>
  );
}
