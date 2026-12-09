import type { HTMLAttributes, ReactNode } from "react";

export type CardTone = "default" | "muted" | "highlight" | "encourage";
export type CardPadding = "sm" | "md" | "lg";
export type CardElement = "section" | "article" | "div";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: CardElement;
  tone?: CardTone;
  padding?: CardPadding;
  interactive?: boolean;
  children: ReactNode;
}

export function Card({
  as = "section",
  tone = "default",
  padding = "md",
  interactive = false,
  className,
  children,
  ...rest
}: CardProps) {
  const Component = as;
  const classes = [
    "v6-card",
    `v6-card--${padding}`,
    tone !== "default" ? `v6-card--${tone}` : "",
    interactive ? "v6-card--interactive" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}
