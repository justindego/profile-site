import { StackId } from './pedal.model';

export enum ProjectKind {
  Work = 'work',
  Personal = 'personal',
}

export enum ProjectStatus {
  Live = 'live',
  InDevelopment = 'in-development',
}

export interface Project {
  title: string;
  /** Who it was for, e.g. "Saryx Engineering Group" or "Personal". */
  where: string;
  kind: ProjectKind;
  status: ProjectStatus;
  /** Which pedals (stacks) this project uses. Drives the filter. */
  stack: StackId[];
  summary: string;
  /** Extra tech shown as tags, next to the stack. */
  tags: string[];
  /**
   * "How it works" bullets. Leave empty for work projects:
   * employer and client IP is described at a high level only.
   */
  details: string[];
}
