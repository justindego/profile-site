import { Component, computed, inject } from '@angular/core';
import { PedalComponent } from '../../shared-components/pedal/pedal';
import { ProfileService } from '../../services/profile.service';
import { ProjectFilterService } from '../../services/project-filter.service';

/** The row of pedals. Each pedal is a stack; switching pedals on filters the projects. */
@Component({
  selector: 'app-signal-chain',
  imports: [PedalComponent],
  templateUrl: './signal-chain.html',
  styleUrl: './signal-chain.css',
})
export class SignalChainComponent {
  protected readonly profile = inject(ProfileService);
  protected readonly filter = inject(ProjectFilterService);

  protected readonly isLive = computed(() => this.filter.engaged().size > 0);
  protected readonly totalProjects = this.profile.projects.length;
}
