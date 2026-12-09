import type { ReactNode } from "react";

export type EmptyStateTone = "neutral" | "encourage";

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  tone?: EmptyStateTone;
  className?: string;
}

function DefaultEmptyIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="4" y="6" width="24" height="20" rx="5" stroke="currentColor" strokeWidth="2.2" />
      <path d="M9 13h14M9 18h9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="22.5" cy="18.5" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  tone = "neutral",
  className,
}: EmptyStateProps) {
  const classes = [
    "v6-empty",
    tone === "encourage" ? "v6-empty--encourage" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes} aria-label={title}>
      <div className="v6-empty-icon" aria-hidden="true">
        {icon ?? <DefaultEmptyIcon />}
      </div>
      <h3 className="v6-empty-title">{title}</h3>
      {description ? <p className="v6-empty-description">{description}</p> : null}
      {action ? <div className="v6-empty-action">{action}</div> : null}
    </section>
  );
}
