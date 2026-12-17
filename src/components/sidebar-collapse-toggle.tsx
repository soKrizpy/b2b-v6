"use client";

import { useEffect, useState } from "react";

type Workspace = "admin" | "tutor" | "student";

const LAPTOP_QUERY = "(min-width: 1024px)";

export default function SidebarCollapseToggle({ workspace }: { workspace: Workspace }) {
  const [collapsed, setCollapsed] = useState(false);
  const storageKey = "bits2bytes-sidebar-" + workspace;
  const shellSelector = '[data-workspace-shell="' + workspace + '"]';

  useEffect(() => {
    const media = window.matchMedia(LAPTOP_QUERY);
    const shell = document.querySelector(shellSelector);

    function syncForViewport() {
      const canManuallyCollapse = media.matches;
      let saved = false;
      if (canManuallyCollapse) {
        try {
          saved = window.localStorage.getItem(storageKey) === "collapsed";
        } catch {
          // Keep the sidebar usable when browser storage is unavailable.
        }
      }
      setCollapsed(canManuallyCollapse && saved);
      shell?.classList.toggle("is-sidebar-collapsed", canManuallyCollapse && saved);
    }

    syncForViewport();
    media.addEventListener("change", syncForViewport);
    return () => media.removeEventListener("change", syncForViewport);
  }, [shellSelector, storageKey]);

  function toggle() {
    if (!window.matchMedia(LAPTOP_QUERY).matches) return;
    const next = !collapsed;
    setCollapsed(next);
    document.querySelector(shellSelector)?.classList.toggle("is-sidebar-collapsed", next);
    try {
      window.localStorage.setItem(storageKey, next ? "collapsed" : "expanded");
    } catch {
      // Keep the in-memory toggle functional when browser storage is unavailable.
    }
  }

  return (
    <button
      className="workspace-sidebar-toggle"
      type="button"
      aria-label={collapsed ? "Perluas navigasi" : "Ciutkan navigasi"}
      aria-expanded={!collapsed}
      aria-controls={workspace + "-sidebar"}
      title={collapsed ? "Perluas navigasi" : "Ciutkan navigasi"}
      onClick={toggle}
    >
      <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {collapsed ? <path d="m9 18 6-6-6-6" /> : <path d="m15 18-6-6 6-6" />}
      </svg>
      <span>{collapsed ? "Perluas navigasi" : "Ciutkan navigasi"}</span>
    </button>
  );
}
