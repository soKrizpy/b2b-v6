import type { HTMLAttributes, ReactNode } from "react";

export type BadgeTone = "primary" | "secondary" | "success" | "encourage" | "neutral";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  icon?: ReactNode;
  children: ReactNode;
}

export function Badge({
  tone = "primary",
  icon,
  className,
  children,
  ...rest
}: BadgeProps) {
  const classes = ["v6-badge", `v6-badge--${tone}`, className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} {...rest}>
      {icon ? <span aria-hidden="true">{icon}</span> : null}
      <span>{children}</span>
    </span>
  );
}
