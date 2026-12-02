import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'jdg-theme';

/**
 * The page follows the system theme until the visitor picks one.
 * The choice is set as data-theme on <html>; styles.css reads it.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  /** Call once at start-up to restore a saved choice. */
  restore(): void {
    const saved = this.readSaved();
    if (saved) {
      this.apply(saved);
    }
  }

  toggle(): void {
    this.apply(this.current() === 'dark' ? 'light' : 'dark');
  }

  private current(): Theme {
    const explicit = this.document.documentElement.dataset['theme'] as Theme | undefined;
    if (explicit) {
      return explicit;
    }
    const prefersDark = this.document.defaultView?.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  private apply(theme: Theme): void {
    this.document.documentElement.dataset['theme'] = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage can be blocked (private windows). The theme still applies for this visit.
    }
  }

  private readSaved(): Theme | null {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }
}
