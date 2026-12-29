import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-section-heading',
  template: `
    <h2>{{ heading }}</h2>
    <p>{{ intro }}</p>
  `,
  styles: `
    :host { display: block; margin-bottom: clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem); text-align: center; }
    h2 { font-size: var(--text-xl); }
    p { margin: .6rem auto 0; max-width: 52rem; color: var(--ink-soft); font-size: 1.125rem; line-height: 1.55; text-wrap: balance; }
  `
})
export class SectionHeadingComponent {
  @Input({required: true}) heading = '';
  @Input({required: true}) intro = '';
}
