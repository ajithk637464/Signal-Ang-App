import { Injectable, computed, effect, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeStore {
  private readonly _theme = signal<Theme>(
    (localStorage.getItem('theme') as Theme) ?? 'light'
  );

  readonly theme = this._theme.asReadonly();
  readonly isDark = computed(() => this._theme() === 'dark');
  readonly themeClass = computed(() => `theme-${this._theme()}`);

  constructor() {
    // Apply theme to DOM and persist whenever it changes
    effect(() => {
      const theme = this._theme();
      document.body.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
    });
  }

  toggle(): void {
    this._theme.update(current => (current === 'light' ? 'dark' : 'light'));
  }

  set(theme: Theme): void {
    this._theme.set(theme);
  }
}
