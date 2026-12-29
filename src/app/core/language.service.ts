import {Injectable} from '@angular/core';
import {SwitchingService} from './switching.service';

export type PortfolioLanguage = 'en' | 'th';

/** Text that exists in both site languages. */
export type Localized = Record<PortfolioLanguage, string>;

@Injectable({providedIn: 'root'})
export class LanguageService {
  private readonly storageKey = 'portfolio-language';
  private current: PortfolioLanguage = localStorage.getItem(this.storageKey) === 'th' ? 'th' : 'en';

  constructor(private readonly switching: SwitchingService) {
    document.documentElement.lang = this.current;
  }

  get language(): PortfolioLanguage {
    return this.current;
  }

  t(text: Localized): string {
    return text[this.current];
  }

  /** The popup already speaks the language being switched to. */
  switchLanguage(): void {
    const next: PortfolioLanguage = this.current === 'en' ? 'th' : 'en';
    this.switching.announce({
      title: next === 'th' ? 'กำลังเปลี่ยนเป็นภาษาไทย' : 'Switching to English',
      hint: next === 'th' ? 'กรุณารอสักครู่...' : 'Please wait a moment...',
      apply: () => {
        this.current = next;
        localStorage.setItem(this.storageKey, next);
        document.documentElement.lang = next;
      }
    });
  }
}
