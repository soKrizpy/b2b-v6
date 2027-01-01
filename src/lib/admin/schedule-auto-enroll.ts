export type ScheduleAutoEnrollDecision = {
  topicModuleId: number | null;
  activeModuleId: number | null;
  enabled: boolean;
};

/** Auto-enroll only when a selected topic belongs to a different active module. */
export function shouldAutoEnrollModule({
  topicModuleId,
  activeModuleId,
  enabled,
}: ScheduleAutoEnrollDecision): boolean {
  return enabled
    && topicModuleId !== null
    && Number.isSafeInteger(topicModuleId)
    && topicModuleId > 0
    && activeModuleId !== topicModuleId;
}
