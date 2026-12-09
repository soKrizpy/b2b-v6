import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  type = "button",
  className,
  style,
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    "v6-btn",
    `v6-btn--${variant}`,
    size === "lg" ? "v6-btn--lg" : "",
    fullWidth ? "v6-btn--full" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={classes}
      style={{ minHeight: 48, minWidth: 48, ...style }}
      {...rest}
    >
      {loading ? "Memproses..." : children}
    </button>
  );
}
