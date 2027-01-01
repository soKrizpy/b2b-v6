import { describe, expect, it } from "vitest";
import { getNextModuleId } from "./module-progression";

describe("getNextModuleId", () => {
  it.each([[29,32],[32,34],[33,39],[39,40],[36,37],[37,38]])(
    "maps %i to %i only when the target module is active",
    (current, next) => {
      expect(getNextModuleId(current, [next])).toBe(next);
    },
  );
  it.each([34,40,38,999])("does not progress from unknown or final module %i", current => {
    expect(getNextModuleId(current, [29,32,34,33,39,40,36,37,38])).toBeNull();
  });
  it("hides progression when the next module is inactive", () => {
    expect(getNextModuleId(29, [29,34])).toBeNull();
  });
});
