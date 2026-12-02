import { Component, computed, inject, input } from '@angular/core';
import { Pedal } from '../../models/pedal.model';
import { Project, ProjectKind, ProjectStatus } from '../../models/project.model';
import { ProfileService } from '../../services/profile.service';
import { ProjectFilterService } from '../../services/project-filter.service';

@Component({
  selector: 'app-project-card',
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCardComponent {
  private readonly profile = inject(ProfileService);
  protected readonly filter = inject(ProjectFilterService);

  readonly project = input.required<Project>();

  protected readonly isWork = computed(() => this.project().kind === ProjectKind.Work);
  protected readonly isInDevelopment = computed(() => this.project().status === ProjectStatus.InDevelopment);

  /** The pedals this project uses, in signal-chain order. */
  protected readonly stackPedals = computed<Pedal[]>(() =>
    this.profile.pedals.filter((pedal) => this.project().stack.includes(pedal.id)),
  );
}
