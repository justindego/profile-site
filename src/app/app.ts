import { Component, inject, OnInit } from '@angular/core';
import { ContactComponent } from './sections/contact/contact';
import { ExperienceComponent } from './sections/experience/experience';
import { HeroComponent } from './sections/hero/hero';
import { ProjectsComponent } from './sections/projects/projects';
import { ReceiptDemoComponent } from './sections/receipt-demo/receipt-demo';
import { SignalChainComponent } from './sections/signal-chain/signal-chain';
import { SiteFooterComponent } from './sections/site-footer/site-footer';
import { SiteHeaderComponent } from './sections/site-header/site-header';
import { SkillsComponent } from './sections/skills/skills';
import { ThemeService } from './services/theme.service';

/** The whole site is one page: sections stacked top to bottom. */
@Component({
  selector: 'app-root',
  imports: [
    SiteHeaderComponent,
    HeroComponent,
    SignalChainComponent,
    ProjectsComponent,
    ReceiptDemoComponent,
    ExperienceComponent,
    SkillsComponent,
    ContactComponent,
    SiteFooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly theme = inject(ThemeService);

  ngOnInit(): void {
    this.theme.restore();
  }
}
