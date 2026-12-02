import { Component, inject } from '@angular/core';
import { ProfileService } from '../../services/profile.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeaderComponent {
  protected readonly theme = inject(ThemeService);
  protected readonly contact = inject(ProfileService).contact;
}
