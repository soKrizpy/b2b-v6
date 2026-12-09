export type ProgressBarTone = "primary" | "secondary" | "success";

export interface ProgressBarProps {
  value: number;
  max?: number;
  label: string;
  showValueText?: boolean;
  tone?: ProgressBarTone;
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  showValueText = true,
  tone = "primary",
  className,
}: ProgressBarProps) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const safeValue = Number.isFinite(value) ? value : 0;
  const percent = Math.round(Math.max(0, Math.min(safeValue / safeMax, 1)) * 100);

  const classes = ["v6-progress", className ?? ""].filter(Boolean).join(" ");
  const fillClass =
    tone === "primary" ? "v6-progress-fill" : `v6-progress-fill v6-progress-fill--${tone}`;

  return (
    <div className={classes}>
      <div className="v6-progress-header">
        <span className="v6-progress-label">{label}</span>
        {showValueText ? <span className="v6-progress-value">{percent}%</span> : null}
      </div>
      <div
        className="v6-progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span className={fillClass} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
