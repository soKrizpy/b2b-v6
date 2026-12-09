"use client";

import { useEffect, useState } from "react";

const THEMES = [
  { id: "sapphire", label: "Sapphire" },
  { id: "ruby", label: "Ruby" },
  { id: "amethyst", label: "Amethyst" },
  { id: "emerald", label: "Emerald" },
] as const;

type ThemeId = (typeof THEMES)[number]["id"];
type AppearanceMode = "light" | "dark";

const THEME_STORAGE_KEY = "bits2bytes-theme";
const MODE_STORAGE_KEY = "bits2bytes-mode";

function GemstoneIcon({ theme }: { theme: ThemeId }) {
  return (
    <svg className={`theme-gem-icon theme-gem-${theme}`} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M8 3.8h16l6 8.2-14 16L2 12l6-8.2Z" fill="currentColor" opacity=".22" />
      <path d="M8 3.8h16l6 8.2H2l6-8.2Z" fill="currentColor" />
      <path d="m2 12 14 16V12H2Z" fill="currentColor" opacity=".72" />
      <path d="m30 12-14 16V12h14Z" fill="currentColor" opacity=".48" />
      <path d="m8 3.8 8 8.2H2l6-8.2Z" fill="currentColor" opacity=".55" />
      <path d="m24 3.8-8 8.2h14l-6-8.2Z" fill="currentColor" opacity=".78" />
    </svg>
  );
}

function SunIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>;
}

function MoonIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.2A8.6 8.6 0 0 1 8.8 3.8 8.8 8.8 0 1 0 20.2 15.2Z" /></svg>;
}

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>("sapphire");
  const [mode, setMode] = useState<AppearanceMode>("light");

  useEffect(() => {
    let storedTheme: string | null = null;
    let storedMode: string | null = null;
    try {
      storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      storedMode = window.localStorage.getItem(MODE_STORAGE_KEY);
    } catch {
      // Keep Sapphire Light when browser storage is unavailable.
    }
    const nextTheme = THEMES.some((item) => item.id === storedTheme) ? storedTheme as ThemeId : "sapphire";
    const nextMode: AppearanceMode = storedMode === "dark" ? "dark" : "light";
    setTheme(nextTheme);
    setMode(nextMode);
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.dataset.mode = nextMode;
    document.documentElement.style.colorScheme = nextMode;
  }, []);

  function cycleTheme() {
    const index = THEMES.findIndex((item) => item.id === theme);
    const nextTheme = THEMES[(index + 1) % THEMES.length].id;
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    try { window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme); } catch { /* Session-only selection. */ }
  }

  function toggleMode() {
    const nextMode: AppearanceMode = mode === "light" ? "dark" : "light";
    setMode(nextMode);
    document.documentElement.dataset.mode = nextMode;
    document.documentElement.style.colorScheme = nextMode;
    try { window.localStorage.setItem(MODE_STORAGE_KEY, nextMode); } catch { /* Session-only selection. */ }
  }

  const themeLabel = THEMES.find((item) => item.id === theme)?.label ?? "Sapphire";
  return (
    <div className="workspace-theme-control" aria-label="Pengaturan tampilan">
      <button type="button" className="workspace-theme-icon-button workspace-theme-gem-button" onClick={cycleTheme}
        aria-label={`Tema ${themeLabel}. Tekan untuk mengganti tema`} title={`Tema: ${themeLabel} · Ganti tema`}>
        <GemstoneIcon theme={theme} />
      </button>
      <button type="button" className="workspace-theme-icon-button workspace-theme-mode-button" onClick={toggleMode}
        aria-label={mode === "light" ? "Light mode aktif. Ganti ke dark mode" : "Dark mode aktif. Ganti ke light mode"}
        title={mode === "light" ? "Light mode" : "Dark mode"}>
        {mode === "light" ? <SunIcon /> : <MoonIcon />}
      </button>
    </div>
  );
}
