import {Component} from '@angular/core';
import {LanguageService, PortfolioLanguage} from '../language.service';

@Component({
  selector: 'app-menubar',
  templateUrl: './menubar.component.html',
  styleUrl: './menubar.component.css'
})
export class MenubarComponent {

  protected readonly aLinks: { text: string; href: string; icon: string } []
  protected isLanguageSwitching = false;
  protected switchingLanguage: PortfolioLanguage = 'th';

  constructor(private readonly languageService: LanguageService) {
    this.aLinks = [
      {text: 'THITIKORN SDE.', href: '#top', icon: 'home'},
      {text: 'Skill/Detail', href: '#skills', icon: 'skills'},
      {text: 'About graduation', href: '#about', icon: 'graduation'},
      {text: 'Public Applications', href: '#apps', icon: 'apps'},
      {text: 'Contact', href: '#contact', icon: 'contact'},
    ]
  }

  protected get language(): PortfolioLanguage {
    return this.languageService.language;
  }

  protected get menuLinks(): { text: string; href: string; icon: string }[] {
    const isThai = this.language === 'th';
    return this.aLinks.map((link, index) => ({
      ...link,
      text: isThai
        ? ['THITIKORN SDE.', '\u0e17\u0e31\u0e01\u0e29\u0e30 / \u0e23\u0e32\u0e22\u0e25\u0e30\u0e40\u0e2d\u0e35\u0e22\u0e14', '\u0e1b\u0e23\u0e30\u0e27\u0e31\u0e15\u0e34\u0e01\u0e32\u0e23\u0e28\u0e36\u0e01\u0e29\u0e32', '\u0e41\u0e2d\u0e1b\u0e1e\u0e25\u0e34\u0e40\u0e04\u0e0a\u0e31\u0e19\u0e17\u0e35\u0e48\u0e40\u0e1c\u0e22\u0e41\u0e1e\u0e23\u0e48', '\u0e15\u0e34\u0e14\u0e15\u0e48\u0e2d'][index]
        : link.text
    }));
  }

  protected get languageAriaLabel(): string {
    return this.language === 'en' ? 'Switch to Thai' : '\u0e40\u0e1b\u0e25\u0e35\u0e48\u0e22\u0e19\u0e40\u0e1b\u0e47\u0e19\u0e20\u0e32\u0e29\u0e32\u0e2d\u0e31\u0e07\u0e01\u0e24\u0e29';
  }

  protected get switchingMessage(): string {
    return this.switchingLanguage === 'th' ? '\u0e01\u0e33\u0e25\u0e31\u0e07\u0e40\u0e1b\u0e25\u0e35\u0e48\u0e22\u0e19\u0e40\u0e1b\u0e47\u0e19\u0e20\u0e32\u0e29\u0e32\u0e44\u0e17\u0e22' : 'Switching to English';
  }

  protected get switchingHint(): string {
    return this.switchingLanguage === 'th' ? '\u0e01\u0e23\u0e38\u0e13\u0e32\u0e23\u0e2d\u0e2a\u0e31\u0e01\u0e04\u0e23\u0e39\u0e48...' : 'Please wait a moment...';
  }

  protected switchLanguage(): void {
    if (this.isLanguageSwitching) return;
    this.switchingLanguage = this.languageService.switchLanguage();
    this.isLanguageSwitching = true;
    window.setTimeout(() => window.location.reload(), 3000);
  }
}
