import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the headline and every project card', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('h1')?.textContent).toContain('From the database');
    expect(page.querySelectorAll('app-project-card').length).toBe(8);
  });

  it('should link the CV PDF as a download in the header and contact section', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const links = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('a[download]');

    expect(links.length).toBe(2);
    links.forEach((link) => expect(link.getAttribute('href')).toBe('Justin-De-Gois-CV.pdf'));
  });

  it('should filter projects when a pedal is switched on', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    const cppPedal = [...page.querySelectorAll<HTMLButtonElement>('app-pedal button')].find((button) =>
      button.textContent?.includes('C++ DSP'),
    );
    cppPedal?.click();
    await fixture.whenStable();

    const titles = [...page.querySelectorAll('app-project-card h3')].map((h3) => h3.textContent?.trim());
    expect(titles).toEqual(['Pi-FX']);
  });
});
