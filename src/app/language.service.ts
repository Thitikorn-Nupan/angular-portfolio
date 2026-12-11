import {Injectable} from '@angular/core';

export type PortfolioLanguage = 'en' | 'th';

@Injectable({providedIn: 'root'})
export class LanguageService {
  private readonly storageKey = 'portfolio-language';

  get language(): PortfolioLanguage {
    return localStorage.getItem(this.storageKey) === 'th' ? 'th' : 'en';
  }

  switchLanguage(): PortfolioLanguage {
    const nextLanguage: PortfolioLanguage = this.language === 'en' ? 'th' : 'en';
    localStorage.setItem(this.storageKey, nextLanguage);
    return nextLanguage;
  }
}
