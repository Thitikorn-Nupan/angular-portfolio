import { Component } from '@angular/core';
import {LanguageService} from '../language.service';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  protected readonly skills : {
    bsTarget : string,
    src : string,
    title : string
  } []

  constructor(private readonly languageService: LanguageService) {
    this.skills = [
      { bsTarget : '#portfolioModal1',  src : 'assets/images/spring-boot-ic.png', title : 'Spring Boot' },
      { bsTarget : '#portfolioModal2',  src : 'assets/images/android-studio-ic.png', title : 'Android Studio' },
      { bsTarget : '#portfolioModal3',  src : 'assets/images/node-js-ic.png', title : 'Node.js' },
      // end row
      { bsTarget : '#portfolioModal4',  src : 'assets/images/ng-ic.png', title : 'Angular' },
      { bsTarget : '#portfolioModal5',  src : 'assets/images/react-ic.png', title : 'React' },
      { bsTarget : '#portfolioModal6',  src : 'assets/images/ts-ic.png', title : 'TypeScript' },
      // end row
      { bsTarget : '#portfolioModal7',  src : 'assets/images/js-ic.png', title : 'JavaScript' },
      { bsTarget : '#portfolioModal8',  src : 'assets/images/java-ic.png', title : 'Java' },
      { bsTarget : '#portfolioModal9',  src : 'assets/images/kotlin-ic.png', title : 'Kotlin' },

      // end row
      { bsTarget : '#portfolioModal10',  src : 'assets/images/sql-server-ic.png', title : 'SQL Server' },
      { bsTarget : '#portfolioModal11',  src : 'assets/images/mysql-ic.png', title : 'MySQL' },
      { bsTarget : '#portfolioModal12',  src : 'assets/images/postgresql-ic.png', title : 'PostgreSQL' },
      // end row
      { bsTarget : '#portfolioModal13',  src : 'assets/images/git-ic.png', title : 'Git' },
      { bsTarget : '#portfolioModal14',  src : 'assets/images/dk-ic.png', title : 'Docker' },
      { bsTarget : '#portfolioModal15',  src : 'assets/images/ln-ic.png', title : 'Linux' },
      { bsTarget : '#portfolioModal20',  src : 'assets/images/gitlab-ic.png', title : 'GitLab' },
      { bsTarget : '#portfolioModal21',  src : 'assets/images/jenkins-ic.png', title : 'Jenkins' },
      { bsTarget : '#portfolioModal22',  src : 'assets/images/jira-ic.png', title : 'Jira' },
    ]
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
}
