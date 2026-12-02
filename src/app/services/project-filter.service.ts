import { computed, inject, Injectable, signal } from '@angular/core';
import { StackId } from '../models/pedal.model';
import { Project } from '../models/project.model';
import { ProfileService } from './profile.service';

/**
 * Which pedals are switched on, shared between the signal chain (which toggles them)
 * and the project grid (which filters by them).
 *
 * A project is shown when it uses EVERY engaged stack. No pedals on = show all.
 */
@Injectable({ providedIn: 'root' })
export class ProjectFilterService {
  private readonly profile = inject(ProfileService);

  private readonly engagedIds = signal<ReadonlySet<StackId>>(new Set());

  readonly engaged = this.engagedIds.asReadonly();

  readonly visibleProjects = computed<Project[]>(() => {
    const engaged = [...this.engagedIds()];
    return this.profile.projects.filter((project) => engaged.every((id) => project.stack.includes(id)));
  });

  readonly engagedNames = computed<string[]>(() =>
    this.profile.pedals.filter((pedal) => this.engagedIds().has(pedal.id)).map((pedal) => pedal.name),
  );

  isEngaged(id: StackId): boolean {
    return this.engagedIds().has(id);
  }

  toggle(id: StackId): void {
    this.engagedIds.update((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  reset(): void {
    this.engagedIds.set(new Set());
  }
}
