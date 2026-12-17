import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import SidebarCollapseToggle from "./sidebar-collapse-toggle";

describe("SidebarCollapseToggle", () => {
  it.each(["admin", "tutor", "student"] as const)("renders an accessible control for the %s workspace", (workspace) => {
    const html = renderToStaticMarkup(<SidebarCollapseToggle workspace={workspace} />);
    expect(html).toContain('type="button"');
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('aria-controls="' + workspace + '-sidebar"');
    expect(html).toContain("Ciutkan navigasi");
  });
});
