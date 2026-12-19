import {Component} from '@angular/core';
import {LanguageService} from '../language.service';

@Component({
  selector: 'app-public-apps',
  templateUrl: './public-apps.component.html',
  styleUrl: './public-apps.component.css'
})
export class PublicAppsComponent {
  constructor(private readonly languageService: LanguageService) {}

  protected get description(): string {
    return this.languageService.language === 'th' ? '\u0e41\u0e2d\u0e1b\u0e1e\u0e25\u0e34\u0e40\u0e04\u0e0a\u0e31\u0e19\u0e17\u0e35\u0e48\u0e40\u0e1c\u0e22\u0e41\u0e1e\u0e23\u0e48' : 'APPS DEPLOYED';
  }

  protected get eyebrow(): string {
    return this.languageService.language === 'th' ? '\u0e1c\u0e25\u0e07\u0e32\u0e19\u0e17\u0e35\u0e48\u0e04\u0e31\u0e14\u0e40\u0e25\u0e37\u0e2d\u0e01' : 'Selected work';
  }

  protected get intro(): string {
    return this.languageService.language === 'th'
      ? '\u0e14\u0e39\u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e41\u0e2d\u0e1b\u0e1e\u0e25\u0e34\u0e40\u0e04\u0e0a\u0e31\u0e19\u0e17\u0e35\u0e48\u0e1c\u0e21\u0e2a\u0e23\u0e49\u0e32\u0e07\u0e41\u0e25\u0e30\u0e40\u0e1c\u0e22\u0e41\u0e1e\u0e23\u0e48 \u0e40\u0e1b\u0e34\u0e14\u0e14\u0e39\u0e41\u0e15\u0e48\u0e25\u0e30\u0e42\u0e1b\u0e23\u0e40\u0e08\u0e01\u0e15\u0e4c\u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e14\u0e39\u0e1f\u0e35\u0e40\u0e08\u0e2d\u0e23\u0e4c \u0e40\u0e17\u0e04\u0e42\u0e19\u0e42\u0e25\u0e22\u0e35 \u0e41\u0e25\u0e30\u0e20\u0e32\u0e1e\u0e2b\u0e19\u0e49\u0e32\u0e08\u0e2d'
      : 'Explore a few applications I have built and deployed. Open any project to see its features, technologies, and screenshots.';
  }

  protected get viewProjectLabel(): string {
    return this.languageService.language === 'th' ? '\u0e14\u0e39\u0e42\u0e1b\u0e23\u0e40\u0e08\u0e01\u0e15\u0e4c' : 'View project';
  }

  protected get openDetailsLabel(): string {
    return this.languageService.language === 'th' ? '\u0e40\u0e1b\u0e34\u0e14\u0e23\u0e32\u0e22\u0e25\u0e30\u0e40\u0e2d\u0e35\u0e22\u0e14\u0e02\u0e2d\u0e07' : 'Open details for';
  }

  protected categoryLabel(category: 'ecommerce' | 'reading' | 'operations'): string {
    if (this.languageService.language === 'th') {
      return ({ ecommerce: '\u0e2d\u0e35\u0e04\u0e2d\u0e21\u0e40\u0e21\u0e34\u0e23\u0e4c\u0e0b', reading: '\u0e2b\u0e19\u0e31\u0e07\u0e2a\u0e37\u0e2d\u0e41\u0e25\u0e30\u0e23\u0e35\u0e27\u0e34\u0e27', operations: '\u0e08\u0e31\u0e14\u0e01\u0e32\u0e23\u0e07\u0e32\u0e19' })[category];
    }
    return ({ ecommerce: 'E-commerce', reading: 'Books & reviews', operations: 'Management' })[category];
  }

  protected readonly apps = [
    {bsTarget: '#portfolioModal16', src: 'assets/images/perfume-shop-app-ic.png', title: 'Perfume Shop', category: 'ecommerce' as const},
    {bsTarget: '#portfolioModal17', src: 'assets/images/review-books-app-ic.png', title: 'Reviews Book', category: 'reading' as const},
    {bsTarget: '#portfolioModal18', src: 'assets/images/maintenance-app-ic.png', title: 'Maintenance System', category: 'operations' as const},
    // {bsTarget: '#portfolioModal19', src: 'assets/images/rest-app-ic.png', title: 'REST APIs Free'}
  ];
}
