"use client";

import { useEffect, useState } from "react";

type Workspace = "admin" | "tutor" | "student";

export default function SidebarCollapseToggle({ workspace }: { workspace: Workspace }) {
  const [collapsed, setCollapsed] = useState(false);
  const storageKey = "bits2bytes-sidebar-" + workspace;
  const shellSelector = '[data-workspace-shell="' + workspace + '"]';

  useEffect(() => {
    let initial = false;
    try {
      initial = window.localStorage.getItem(storageKey) === "collapsed";
    } catch {
      // Keep the sidebar usable when browser storage is unavailable.
    }
    setCollapsed(initial);
    document.querySelector(shellSelector)?.classList.toggle("is-sidebar-collapsed", initial);
  }, [shellSelector, storageKey]);

  function toggle() {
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
