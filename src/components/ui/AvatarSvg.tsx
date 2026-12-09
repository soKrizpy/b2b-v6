export type AvatarCharacter =
  | "robot"
  | "astronot"
  | "penjelajah"
  | "ilmuwan"
  | "seniman"
  | "pembangun";

export type AvatarColor =
  | "biru"
  | "toska"
  | "ungu"
  | "kuning"
  | "hijau"
  | "karang";

export interface AvatarSvgProps {
  character?: AvatarCharacter;
  color?: AvatarColor;
  size?: number;
  label?: string;
  className?: string;
}

export const AVATAR_CHARACTERS: ReadonlyArray<{ id: AvatarCharacter; label: string }> = [
  { id: "robot", label: "Robot Pintar" },
  { id: "astronot", label: "Astronot" },
  { id: "penjelajah", label: "Penjelajah" },
  { id: "ilmuwan", label: "Ilmuwan" },
  { id: "seniman", label: "Seniman" },
  { id: "pembangun", label: "Pembangun" },
];

export const AVATAR_COLORS: ReadonlyArray<{
  id: AvatarColor;
  label: string;
  bg: string;
  accent: string;
}> = [
  { id: "biru", label: "Biru Langit", bg: "#DBEAFE", accent: "#1D4ED8" },
  { id: "toska", label: "Toska Laut", bg: "#CCFBF1", accent: "#0F766E" },
  { id: "ungu", label: "Ungu Bintang", bg: "#EDE9FE", accent: "#6D28D9" },
  { id: "kuning", label: "Kuning Mentari", bg: "#FEF3C7", accent: "#B45309" },
  { id: "hijau", label: "Hijau Daun", bg: "#DCFCE7", accent: "#15803D" },
  { id: "karang", label: "Karang Hangat", bg: "#FFEDD5", accent: "#C2410C" },
];

function CharacterFigure({ character, accent }: { character: AvatarCharacter; accent: string }) {
  switch (character) {
    case "robot":
      return (
        <>
          <line x1="32" y1="10" x2="32" y2="17" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="9" r="3" fill={accent} />
          <rect x="16" y="17" width="32" height="28" rx="9" fill="#FFFFFF" stroke={accent} strokeWidth="3" />
          <rect x="21" y="23" width="22" height="10" rx="5" fill="#1E293B" />
          <circle cx="27" cy="28" r="2.2" fill="#38BDF8" />
          <circle cx="37" cy="28" r="2.2" fill="#38BDF8" />
          <path d="M26 38c2 2.5 10 2.5 12 0" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
          <rect x="20" y="47" width="24" height="11" rx="5" fill={accent} />
        </>
      );
    case "astronot":
      return (
        <>
          <circle cx="32" cy="30" r="18" fill="#FFFFFF" stroke={accent} strokeWidth="3" />
          <rect x="20" y="21" width="24" height="16" rx="8" fill="#1E293B" />
          <circle cx="27" cy="28" r="2" fill="#F8FAFC" />
          <circle cx="37" cy="28" r="2" fill="#F8FAFC" />
          <path d="M25 24l4-2" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 47c2-4 26-4 28 0v11H18V47z" fill={accent} />
          <circle cx="32" cy="52" r="3" fill="#FFFFFF" />
        </>
      );
    case "penjelajah":
      return (
        <>
          <circle cx="32" cy="32" r="13" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M15 24c4-9 30-9 34 0H15z" fill={accent} stroke="#1E293B" strokeWidth="2.2" />
          <rect x="12" y="22" width="40" height="4" rx="2" fill={accent} />
          <circle cx="27.5" cy="31" r="2" fill="#1E293B" />
          <circle cx="36.5" cy="31" r="2" fill="#1E293B" />
          <path d="M28 37c2.5 2 5.5 2 8 0" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M20 46h24l3 12H17l3-12z" fill={accent} />
          <circle cx="32" cy="51" r="3" fill="#FEF3C7" />
        </>
      );
    case "ilmuwan":
      return (
        <>
          <path d="M21 22c3-7 19-9 23-1" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="32" r="13" fill="#FED7AA" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="26.5" cy="31" r="5" fill="#FFFFFF" stroke={accent} strokeWidth="2.4" />
          <circle cx="37.5" cy="31" r="5" fill="#FFFFFF" stroke={accent} strokeWidth="2.4" />
          <line x1="31.5" y1="31" x2="32.5" y2="31" stroke={accent} strokeWidth="2.4" />
          <circle cx="26.5" cy="31" r="1.6" fill="#1E293B" />
          <circle cx="37.5" cy="31" r="1.6" fill="#1E293B" />
          <path d="M28 38c2.5 2 5.5 2 8 0" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M19 46h26l2 12H17l2-12z" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <path d="M28 46l4 7 4-7" fill={accent} />
        </>
      );
    case "seniman":
      return (
        <>
          <circle cx="32" cy="33" r="13" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M18 24c2-8 25-11 29-2l-13 3-16-1z" fill={accent} stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="32" cy="14" r="2.2" fill={accent} />
          <circle cx="27.5" cy="32" r="2" fill="#1E293B" />
          <circle cx="36.5" cy="32" r="2" fill="#1E293B" />
          <path d="M28 38c2.5 2 5.5 2 8 0" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M19 47h26l2 11H17l2-11z" fill={accent} />
          <circle cx="27" cy="52" r="2" fill="#FDE047" />
          <circle cx="35" cy="53" r="2" fill="#93C5FD" />
        </>
      );
    case "pembangun":
      return (
        <>
          <circle cx="32" cy="33" r="13" fill="#FED7AA" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M18 24a14 14 0 0 1 28 0H18z" fill={accent} stroke="#1E293B" strokeWidth="2.2" />
          <rect x="15" y="23" width="34" height="4" rx="2" fill={accent} />
          <rect x="29" y="14" width="6" height="9" rx="2" fill="#FFFFFF" opacity="0.85" />
          <circle cx="27.5" cy="32" r="2" fill="#1E293B" />
          <circle cx="36.5" cy="32" r="2" fill="#1E293B" />
          <path d="M28 38c2.5 2 5.5 2 8 0" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M19 47h26l2 11H17l2-11z" fill={accent} />
          <rect x="23" y="47" width="4" height="11" fill="#FFFFFF" opacity="0.85" />
          <rect x="37" y="47" width="4" height="11" fill="#FFFFFF" opacity="0.85" />
        </>
      );
  }
}

export function AvatarSvg({
  character = "robot",
  color = "biru",
  size = 64,
  label,
  className,
}: AvatarSvgProps) {
  const safeSize = Number.isFinite(size) && size >= 48 ? Math.round(size) : 64;
  const palette = AVATAR_COLORS.find((item) => item.id === color) ?? AVATAR_COLORS[0];
  const charMeta = AVATAR_CHARACTERS.find((item) => item.id === character) ?? AVATAR_CHARACTERS[0];
  const ariaLabel = label ?? `Avatar ${charMeta.label} (${palette.label})`;

  return (
    <span
      className={["v6-avatar", className ?? ""].filter(Boolean).join(" ")}
      style={{ width: safeSize, height: safeSize }}
    >
      <svg
        width={safeSize}
        height={safeSize}
        viewBox="0 0 64 64"
        fill="none"
        role="img"
        aria-label={ariaLabel}
      >
        <rect width="64" height="64" rx="18" fill={palette.bg} />
        <CharacterFigure character={charMeta.id} accent={palette.accent} />
      </svg>
    </span>
  );
}
