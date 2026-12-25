import { Component } from '@angular/core';
import {LanguageService} from '../language.service';

type SkillFilter = 'all' | 'frontend' | 'backend' | 'mobile' | 'database' | 'tools';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  protected selectedCategory: SkillFilter = 'all';

  protected readonly skills : {
    bsTarget : string,
    src : string,
    title : string,
    category: 'frontend' | 'backend' | 'mobile' | 'database' | 'tools'
  } []

  constructor(private readonly languageService: LanguageService) {
    this.skills = [
      { bsTarget : '#portfolioModal1',  src : 'assets/images/spring-boot-ic.png', title : 'Spring Boot', category: 'backend' },
      { bsTarget : '#portfolioModal2',  src : 'assets/images/android-studio-ic.png', title : 'Android Studio', category: 'mobile' },
      { bsTarget : '#portfolioModal3',  src : 'assets/images/node-js-ic.png', title : 'Node.js', category: 'backend' },
      // end row
      { bsTarget : '#portfolioModal4',  src : 'assets/images/ng-ic.png', title : 'Angular', category: 'frontend' },
      { bsTarget : '#portfolioModal5',  src : 'assets/images/react-ic.png', title : 'React', category: 'frontend' },
      { bsTarget : '#portfolioModal6',  src : 'assets/images/ts-ic.png', title : 'TypeScript', category: 'frontend' },
      // end row
      { bsTarget : '#portfolioModal7',  src : 'assets/images/js-ic.png', title : 'JavaScript', category: 'frontend' },
      { bsTarget : '#portfolioModal8',  src : 'assets/images/java-ic.png', title : 'Java', category: 'backend' },
      { bsTarget : '#portfolioModal9',  src : 'assets/images/kotlin-ic.png', title : 'Kotlin', category: 'mobile' },

      // end row
      { bsTarget : '#portfolioModal10',  src : 'assets/images/sql-server-ic.png', title : 'SQL Server', category: 'database' },
      { bsTarget : '#portfolioModal11',  src : 'assets/images/mysql-ic.png', title : 'MySQL', category: 'database' },
      { bsTarget : '#portfolioModal12',  src : 'assets/images/postgresql-ic.png', title : 'PostgreSQL', category: 'database' },
      // end row
      { bsTarget : '#portfolioModal13',  src : 'assets/images/git-ic.png', title : 'Git', category: 'tools' },
      { bsTarget : '#portfolioModal14',  src : 'assets/images/dk-ic.png', title : 'Docker', category: 'tools' },
      { bsTarget : '#portfolioModal15',  src : 'assets/images/ln-ic.png', title : 'Linux', category: 'tools' },
      { bsTarget : '#portfolioModal20',  src : 'assets/images/gitlab-ic.png', title : 'GitLab', category: 'tools' },
      { bsTarget : '#portfolioModal21',  src : 'assets/images/jenkins-ic.png', title : 'Jenkins', category: 'tools' },
      { bsTarget : '#portfolioModal22',  src : 'assets/images/jira-ic.png', title : 'Jira', category: 'tools' },
      // end row
      { bsTarget : '#portfolioModal23',  src : 'assets/images/strapi-ic.png', title : 'Strapi', category: 'backend' },
      { bsTarget : '#portfolioModal24',  src : 'assets/images/vue-ic.png', title : 'Vue.js', category: 'frontend' },
    ]
  }

  protected get filteredSkills() {
    return this.selectedCategory === 'all'
      ? this.skills
      : this.skills.filter((skill) => skill.category === this.selectedCategory);
  }

  protected get filters(): { value: SkillFilter, label: string }[] {
    const isThai = this.languageService.language === 'th';
    return [
      { value: 'all', label: isThai ? '\u0e17\u0e31\u0e49\u0e07\u0e2b\u0e21\u0e14' : 'All' },
      { value: 'frontend', label: 'Frontend' },
      { value: 'backend', label: 'Backend' },
      { value: 'mobile', label: 'Mobile' },
      { value: 'database', label: 'Database' },
      { value: 'tools', label: isThai ? '\u0e40\u0e04\u0e23\u0e37\u0e48\u0e2d\u0e07\u0e21\u0e37\u0e2d' : 'Tools' }
    ];
  }

  protected categoryLabel(category: 'frontend' | 'backend' | 'mobile' | 'database' | 'tools'): string {
    if (this.languageService.language === 'th') {
      return ({ frontend: 'Frontend', backend: 'Backend', mobile: '\u0e21\u0e37\u0e2d\u0e16\u0e37\u0e2d', database: '\u0e10\u0e32\u0e19\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25', tools: '\u0e40\u0e04\u0e23\u0e37\u0e48\u0e2d\u0e07\u0e21\u0e37\u0e2d' })[category];
    }
    return category.charAt(0).toUpperCase() + category.slice(1);
  }

  protected get description(): string {
    return this.languageService.language === 'th' ? '\u0e17\u0e31\u0e01\u0e29\u0e30\u0e14\u0e49\u0e32\u0e19\u0e27\u0e34\u0e0a\u0e32\u0e0a\u0e35\u0e1e' : 'PROFESSIONAL SKILLS';
  }

  protected get eyebrow(): string {
    return this.languageService.language === 'th' ? '\u0e40\u0e17\u0e04\u0e42\u0e19\u0e42\u0e25\u0e22\u0e35\u0e17\u0e35\u0e48\u0e1c\u0e21\u0e43\u0e0a\u0e49\u0e07\u0e32\u0e19' : 'What I work with';
  }

  protected get intro(): string {
    return this.languageService.language === 'th'
      ? '\u0e23\u0e27\u0e21\u0e40\u0e17\u0e04\u0e42\u0e19\u0e42\u0e25\u0e22\u0e35\u0e41\u0e25\u0e30\u0e40\u0e04\u0e23\u0e37\u0e48\u0e2d\u0e07\u0e21\u0e37\u0e2d\u0e17\u0e35\u0e48\u0e1c\u0e21\u0e43\u0e0a\u0e49\u0e2a\u0e23\u0e49\u0e32\u0e07 \u0e40\u0e0a\u0e37\u0e48\u0e2d\u0e21\u0e15\u0e48\u0e2d \u0e41\u0e25\u0e30\u0e14\u0e39\u0e41\u0e25\u0e41\u0e2d\u0e1b\u0e1e\u0e25\u0e34\u0e40\u0e04\u0e0a\u0e31\u0e19'
      : 'A collection of technologies and tools I use to build, connect, and maintain applications.';
  }

  protected get viewDetailsLabel(): string {
    return this.languageService.language === 'th' ? '\u0e14\u0e39\u0e23\u0e32\u0e22\u0e25\u0e30\u0e40\u0e2d\u0e35\u0e22\u0e14' : 'View details';
  }

  protected get skillAriaLabel(): string {
    return this.languageService.language === 'th' ? '\u0e17\u0e31\u0e01\u0e29\u0e30\u0e14\u0e49\u0e32\u0e19\u0e27\u0e34\u0e0a\u0e32\u0e0a\u0e35\u0e1e' : 'Professional skills';
  }

  protected get filterAriaLabel(): string {
    return this.languageService.language === 'th' ? '\u0e01\u0e23\u0e2d\u0e07\u0e15\u0e32\u0e21\u0e1b\u0e23\u0e30\u0e40\u0e20\u0e17\u0e17\u0e31\u0e01\u0e29\u0e30' : 'Filter skills by category';
  }
}
