import {Injectable, NgZone} from '@angular/core';
import {UI} from '../data/ui.data';
import {LanguageService} from './language.service';
import {SwitchingService} from './switching.service';

type Theme = 'light' | 'dark';

/** Defined in index.html, which also sets the theme before the first paint. */
declare global {
  interface Window {
    portfolioTheme: {
      current: () => Theme;
      choose: (theme: Theme) => void;
      apply: (theme: Theme) => void;
    };
  }
}

const CHECK_EVERY_MS = 30_000;

/**
 * Follows Thailand time while the page stays open: dark from 18:00 to 06:00.
 * A manual choice wins until the next of those two times.
 */
@Injectable({providedIn: 'root'})
export class ThemeService {
  constructor(private readonly lang: LanguageService,
              private readonly switching: SwitchingService,
              private readonly zone: NgZone) {}

  get isDark(): boolean {
    return document.documentElement.dataset['theme'] === 'dark';
  }

  toggle(): void {
    const theme = this.isDark ? 'light' : 'dark';
    this.announce(theme, () => window.portfolioTheme.choose(theme));
  }

  watch(): void {
    this.zone.runOutsideAngular(() => {
      window.setInterval(() => this.check(), CHECK_EVERY_MS);
      document.addEventListener('visibilitychange', () => this.check());
    });
  }

  private check(): void {
    const theme = window.portfolioTheme.current();
    // A hidden page waits, so the visitor sees the popup when they come back.
    if (document.hidden || document.documentElement.dataset['theme'] === theme) return;

    this.zone.run(() => this.announce(theme, () => window.portfolioTheme.apply(theme)));
  }

  private announce(theme: Theme, apply: () => void): void {
    this.switching.announce({
      title: this.lang.t(UI.switching[theme]),
      hint: this.lang.t(UI.switching.wait),
      apply
    });
  }
}
