import {Component, Input} from '@angular/core';
import {LanguageService} from '../../core/language.service';
import {UI} from '../../data/ui.data';

@Component({
  selector: 'app-rating',
  template: `
    <span role="img" [attr.aria-label]="stars + ' ' + lang.t(ui.skills.rating)">
      <svg *ngFor="let n of steps" viewBox="0 0 24 24" aria-hidden="true" [class.is-on]="n <= stars">
        <path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z"/>
      </svg>
    </span>
  `,
  styles: `
    span { display: inline-flex; gap: .2rem; }
    svg { width: 1.1rem; height: 1.1rem; fill: var(--rule); }
    svg.is-on { fill: var(--accent); }
  `
})
export class RatingComponent {
  @Input({required: true}) stars = 0;
  protected readonly steps = [1, 2, 3, 4, 5];
  protected readonly ui = UI;

  constructor(protected readonly lang: LanguageService) {}
}
