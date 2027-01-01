export const MODULE_PROGRESSION = {
  scratch: [29, 32, 34],
  python: [33, 39, 40],
  mitAppInventor: [36, 37, 38],
} as const;

export type ModuleProgressionProgram = keyof typeof MODULE_PROGRESSION;

export function getNextModuleId(
  currentModuleId: number | string,
  activeModuleIds: Iterable<number | string>,
): number | null {
  const current = Number(currentModuleId);
  const active = new Set(Array.from(activeModuleIds, Number));
  for (const levels of Object.values(MODULE_PROGRESSION)) {
    const index = levels.indexOf(current as never);
    if (index < 0 || index >= levels.length - 1) continue;
    const next = levels[index + 1];
    return active.has(next) ? next : null;
  }
  return null;
}
