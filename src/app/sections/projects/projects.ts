import { Component, inject } from '@angular/core';
import { ProjectCardComponent } from '../../shared-components/project-card/project-card';
import { ProjectFilterService } from '../../services/project-filter.service';

@Component({
  selector: 'app-projects',
  imports: [ProjectCardComponent],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class ProjectsComponent {
  protected readonly filter = inject(ProjectFilterService);
}
