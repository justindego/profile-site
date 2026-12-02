import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ProjectFilterService } from './project-filter.service';

describe('ProjectFilterService', () => {
  let service: ProjectFilterService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    service = TestBed.inject(ProjectFilterService);
  });

  it('shows every project when no pedal is engaged', () => {
    expect(service.visibleProjects().length).toBe(8);
  });

  it('shows only projects that use every engaged stack', () => {
    service.toggle('angular');
    service.toggle('sql');

    const titles = service.visibleProjects().map((project) => project.title);
    expect(titles).toEqual(['HSEC Online', 'TMP 2.0', 'RBCT system rewrite']);
  });

  it('switches a pedal off when toggled twice', () => {
    service.toggle('ai');
    service.toggle('ai');

    expect(service.isEngaged('ai')).toBeFalse();
    expect(service.visibleProjects().length).toBe(8);
  });

  it('reset bypasses every pedal', () => {
    service.toggle('mobile');
    service.toggle('cpp');
    service.reset();

    expect(service.engaged().size).toBe(0);
    expect(service.engagedNames()).toEqual([]);
  });
});
