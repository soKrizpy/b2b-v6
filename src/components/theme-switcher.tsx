"use client";

import { useEffect, useState } from "react";

type AppearanceMode = "light" | "dark";
const MODE_STORAGE_KEY = "bits2bytes-mode";
const LEGACY_THEME_STORAGE_KEY = "bits2bytes-theme";

function SunIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>;
}
function MoonIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.2A8.6 8.6 0 0 1 8.8 3.8 8.8 8.8 0 1 0 20.2 15.2Z" /></svg>;
}

export default function ThemeSwitcher() {
  const [mode, setMode] = useState<AppearanceMode>("light");

  useEffect(() => {
    let storedMode: string | null = null;
    try {
      storedMode = window.localStorage.getItem(MODE_STORAGE_KEY);
      window.localStorage.removeItem(LEGACY_THEME_STORAGE_KEY);
    } catch {
      // Keep Light as the default when browser storage is unavailable.
    }
    const nextMode: AppearanceMode = storedMode === "dark" ? "dark" : "light";
    setMode(nextMode);
    document.documentElement.dataset.theme = nextMode;
    document.documentElement.dataset.mode = nextMode;
    document.documentElement.style.colorScheme = nextMode;
  }, []);

  function toggleMode() {
    const nextMode: AppearanceMode = mode === "light" ? "dark" : "light";
    setMode(nextMode);
    document.documentElement.dataset.theme = nextMode;
    document.documentElement.dataset.mode = nextMode;
    document.documentElement.style.colorScheme = nextMode;
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, nextMode);
      window.localStorage.removeItem(LEGACY_THEME_STORAGE_KEY);
    } catch {
      // Session-only selection when browser storage is unavailable.
    }
  }

  return (
    <div className="workspace-theme-control" aria-label="Pengaturan tampilan">
      <button type="button" className="workspace-theme-icon-button workspace-theme-mode-button"
        onClick={toggleMode}
        aria-label={mode === "light" ? "Light mode aktif. Ganti ke dark mode" : "Dark mode aktif. Ganti ke light mode"}
        title={mode === "light" ? "Light mode" : "Dark mode"}>
        {mode === "light" ? <SunIcon /> : <MoonIcon />}
      </button>
    </div>
  );
}
