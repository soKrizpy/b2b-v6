import { describe, expect, it } from "vitest";
import { resolveSequentialTopicAccess } from "./sequential-topic-access";

const topics = [1, 2, 3, 4].map((id) => ({ id, orderIndex: id }));

describe("resolveSequentialTopicAccess", () => {
  it("opens topic 1 automatically and locks the remaining topics", () => {
    expect(resolveSequentialTopicAccess({ topics, completedTopicIds: [], manuallyReleasedTopicIds: [] }).map(x => x.status))
      .toEqual(["Terbuka (Otomatis)", "Terkunci", "Terkunci", "Terkunci"]);
  });
  it("opens the first published topic automatically even when its order index is zero", () => {\n    const result = resolveSequentialTopicAccess({\n      topics: [{ id: 29, orderIndex: 0 }, { id: 30, orderIndex: 1 }],\n      completedTopicIds: [],\n      manuallyReleasedTopicIds: [],\n    });\n    expect(result.map((item) => item.status)).toEqual(["Terbuka (Otomatis)", "Terkunci"]);\n  });\n  it("opens N+1 automatically when N is completed", () => {
    expect(resolveSequentialTopicAccess({ topics, completedTopicIds: [1, 2], manuallyReleasedTopicIds: [] }).map(x => x.status))
      .toEqual(["Selesai", "Selesai", "Terbuka (Otomatis)", "Terkunci"]);
  });
  it("lets an explicit meeting/admin release open a locked topic manually", () => {
    expect(resolveSequentialTopicAccess({ topics, completedTopicIds: [], manuallyReleasedTopicIds: [3] }).map(x => x.status))
      .toEqual(["Terbuka (Otomatis)", "Terkunci", "Terbuka (Manual)", "Terkunci"]);
  });
  it("preserves in-progress state and completed status", () => {
    const result = resolveSequentialTopicAccess({ topics, completedTopicIds: [1], manuallyReleasedTopicIds: [4], inProgressTopicIds: [2] });
    expect(result.map(x => x.state)).toEqual(["completed", "in_progress", "locked", "available"]);
    expect(result.map(x => x.status)).toEqual(["Selesai", "Terbuka (Otomatis)", "Terkunci", "Terbuka (Manual)"]);
  });
  it("fails closed for paused modules", () => {
    expect(resolveSequentialTopicAccess({ topics, completedTopicIds: [1], manuallyReleasedTopicIds: [3], moduleActive: false }).every(x => x.status === "Terkunci")).toBe(true);
  });
});
