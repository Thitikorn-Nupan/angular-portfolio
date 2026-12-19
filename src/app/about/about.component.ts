import {Component} from '@angular/core';
import {LanguageService} from '../language.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  constructor(private readonly languageService: LanguageService) {}

  protected get isThai(): boolean {
    return this.languageService.language === 'th';
  }

  protected get description(): string {
    return this.isThai ? '\u0e40\u0e2a\u0e49\u0e19\u0e17\u0e32\u0e07\u0e01\u0e32\u0e23\u0e40\u0e23\u0e35\u0e22\u0e19\u0e23\u0e39\u0e49' : 'THE JOURNEY';
  }

  protected get eyebrow(): string {
    return this.isThai ? '\u0e01\u0e32\u0e23\u0e28\u0e36\u0e01\u0e29\u0e32\u0e41\u0e25\u0e30\u0e01\u0e32\u0e23\u0e40\u0e15\u0e34\u0e1a\u0e42\u0e15' : 'Education & growth';
  }

  protected get intro(): string {
    return this.isThai
      ? '\u0e17\u0e38\u0e01\u0e01\u0e49\u0e32\u0e27\u0e0a\u0e48\u0e27\u0e22\u0e43\u0e2b\u0e49\u0e1c\u0e21\u0e1e\u0e31\u0e12\u0e19\u0e32\u0e1e\u0e37\u0e49\u0e19\u0e10\u0e32\u0e19\u0e14\u0e49\u0e32\u0e19\u0e0b\u0e2d\u0e1f\u0e15\u0e4c\u0e41\u0e27\u0e23\u0e4c\u0e43\u0e2b\u0e49\u0e41\u0e02\u0e47\u0e07\u0e41\u0e23\u0e07\u0e02\u0e36\u0e49\u0e19 \u0e41\u0e25\u0e30\u0e04\u0e49\u0e19\u0e1e\u0e1a\u0e07\u0e32\u0e19\u0e17\u0e35\u0e48\u0e2d\u0e22\u0e32\u0e01\u0e17\u0e33\u0e15\u0e48\u0e2d\u0e44\u0e1b'
      : 'Every step has helped me build a stronger foundation in software development and discover the kind of work I want to keep doing.';
  }

  protected readonly educations = [
    {
      timeline: '2019 – 2022',
      major: 'Computer Business',
      nameWork: 'Pateeppaleepol Technological College',
      logo: 'assets/images/pateeppaleepol-logo.png',
      shortAddressWork: 'Bang Khun Thian, Bangkok, Thailand',
      description: 'Built my programming foundation with Java, PHP, JavaScript, and TypeScript, then applied it to my first web applications.',
      tags: ['Java', 'PHP', 'JavaScript', 'Web Basics'],
      projectsLink: false
    },
    {
      timeline: '2022 – 2026',
      major: 'Computer Science',
      nameWork: 'Rajamangala University of Technology Phra Nakhon (RMUTP)',
      logo: 'assets/images/rmutp-logo.png',
      shortAddressWork: 'Dusit, Bangkok, Thailand',
      description: 'Focused on backend development, software architecture, and frameworks, including Java, Spring Boot, Node.js, and TypeScript.',
      tags: ['Java', 'Spring Boot', 'Node.js', 'TypeScript'],
      projectsLink: true
    }
  ];

  protected get workExperienceLabel(): string {
    return this.isThai ? '\u0e1b\u0e23\u0e30\u0e2a\u0e1a\u0e01\u0e32\u0e23\u0e17\u0e33\u0e07\u0e32\u0e19' : 'Work Experience';
  }

  protected get educationLabel(): string {
    return this.isThai ? '\u0e01\u0e32\u0e23\u0e28\u0e36\u0e01\u0e29\u0e32' : 'Education';
  }

  protected get projectsLabel(): string {
    return this.isThai ? '\u0e14\u0e39\u0e1c\u0e25\u0e07\u0e32\u0e19\u0e2a\u0e32\u0e18\u0e32\u0e23\u0e13\u0e30\u0e02\u0e2d\u0e07\u0e1c\u0e21' : 'View my public projects';
  }
}
