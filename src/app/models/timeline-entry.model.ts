export interface TimelineEntry {
  when: string;
  title: string;
  /** Job title(s). More than one means promotions, oldest first. */
  roles: string[];
  description: string;
}
