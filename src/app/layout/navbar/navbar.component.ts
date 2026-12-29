import {AfterViewInit, Component, NgZone, OnDestroy} from '@angular/core';
import {LanguageService} from '../../core/language.service';
import {ResumePreviewService} from '../../core/resume-preview.service';
import {ThemeService} from '../../core/theme.service';
import {UI} from '../../data/ui.data';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  protected readonly ui = UI;
  protected readonly links = [
    {id: 'apps', label: UI.nav.projects, icon: 'M3.5 5h17v14h-17zM3.5 9.2h17M6.4 7.1h.01M9 7.1h.01'},
    {id: 'about', label: UI.nav.journey, icon: 'M4 8h16v11.5H4zM9 8V4.5h6V8M4 13h16M12 11.8v2.4'},
    {id: 'skills', label: UI.nav.skills, icon: 'M12 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM8.6 13.4 7.5 21l4.5-2.6 4.5 2.6-1.1-7.6'},
    {id: 'contact', label: UI.nav.contact, icon: 'M4 5h16v11.5h-8.5L7 20.5v-4H4zM8 9.3h8M8 12.4h5'}
  ];
  protected activeId = '';
  private frame = 0;

  constructor(protected readonly lang: LanguageService,
              protected readonly resume: ResumePreviewService,
              protected readonly theme: ThemeService,
              private readonly zone: NgZone) {}

  ngAfterViewInit(): void {
    // Outside Angular: scrolling only triggers change detection when the section changes.
    this.zone.runOutsideAngular(() => window.addEventListener('scroll', this.onScroll, {passive: true}));
    this.onScroll();
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    cancelAnimationFrame(this.frame);
  }

  private readonly onScroll = (): void => {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => {
      const next = this.findCurrentSection();
      if (next !== this.activeId) this.zone.run(() => this.activeId = next);
    });
  };

  private findCurrentSection(): string {
    const {scrollHeight} = document.documentElement;
    // The last section is too short to reach the reading line on tall screens.
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 4) return 'contact';

    const readingLine = window.innerHeight * .4;
    return this.links
      .filter(({id}) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= readingLine)
      .at(-1)?.id ?? '';
  }
}
