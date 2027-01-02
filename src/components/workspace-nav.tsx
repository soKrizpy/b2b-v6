"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export type WorkspaceNavItem = {
  href: string;
  label: string;
  description: string;
  /** Additional route roots represented by this navigation item. */
  matchPaths?: string[];
};

export function getActiveWorkspaceNavHref(
  pathname: string,
  items: WorkspaceNavItem[],
): string | undefined {
  const matchingRoute = items
    .flatMap((item) => [item.href, ...(item.matchPaths ?? [])].map((path) => ({ item, path })))
    .filter(({ path }) => pathname === path || pathname.startsWith(`${path}/`))
    .sort((a, b) => b.path.length - a.path.length)[0];

  return matchingRoute?.item.href;
}

function NavigationIcon({ href }: { href: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (href === "/student") return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" {...common}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>;
  if (href === "/student/lessons" || href.startsWith("/student/lessons/")) return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" {...common}><path d="m3 6 6-3 6 3 6-3v14l-6 3-6-3-6 3zM9 3v14m6-11v14"/><path d="M18 9.5a2.5 2.5 0 1 0-5 0c0 2 2.5 4.5 2.5 4.5S18 11.5 18 9.5Z"/><circle cx="15.5" cy="9.5" r=".6" fill="currentColor" stroke="none"/></svg>;
  if (href === "/student/parent-hub" || href.startsWith("/student/parent-hub/")) return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" {...common}><rect x="4" y="4" width="13" height="17" rx="2"/><path d="M8 2v4m5-4v4M8 10h5m-5 4h4"/><circle cx="18" cy="17" r="4"/><path d="M18 15v2l1.3.8"/></svg>;


  if (href.includes("students") || href.includes("users")) return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" {...common}><circle cx="9" cy="8" r="3.2"/><path d="M3 20v-1.5a5.5 5.5 0 0 1 11 0V20M16 5.2a3.2 3.2 0 0 1 0 6.2m2 3a4.8 4.8 0 0 1 3 4.3V20"/></svg>;
  if (href.includes("schedule")) return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" {...common}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M8 14h3m-3 3h7"/></svg>;
  if (href.includes("lessons")) return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" {...common}><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H20v17H5.5A2.5 2.5 0 0 1 3 17.5zM3 17.5A2.5 2.5 0 0 1 5.5 15H20M8 7h8m-8 4h6"/></svg>;
  if (href.includes("operations") || href.includes("reports")) return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" {...common}><path d="M4 19V5m0 14h17M8 16v-4m5 4V7m5 9V9"/></svg>;
  if (href.includes("parent-hub")) return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" {...common}><path d="M20.8 8.8c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.7Z"/></svg>;
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" {...common}><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/></svg>;
}

export default function WorkspaceNav({ items, className, mobileAction }: { items: WorkspaceNavItem[]; className: string; mobileAction?: ReactNode }) {
  const pathname = usePathname();
  // Resolve the single most-specific navigation item matching this route.
  // Explicit aliases cover pages that redirect to a canonical route outside
  // the menu item's href (for example /admin/users -> /admin/students).
  const activeHref = getActiveWorkspaceNavHref(pathname, items);

  return (
    <nav className={className} aria-label="Navigasi workspace">
      {items.map((item) => {
        const active = item.href === activeHref;
        return (
          <Link className={`${className.replace("-nav", "-link")} workspace-nav-link${active ? " is-active" : ""}`}
            href={item.href} key={item.href} aria-current={active ? "page" : undefined} aria-label={item.label} title={item.label} prefetch={false}>
            <span className="workspace-nav-icon"><NavigationIcon href={item.href} /></span>
            <span className="workspace-nav-copy"><strong>{item.label}</strong><small>{item.description}</small></span>
          </Link>
        );
      })}
      {mobileAction ? <div className="workspace-nav-mobile-action">{mobileAction}</div> : null}
    </nav>
  );
}
