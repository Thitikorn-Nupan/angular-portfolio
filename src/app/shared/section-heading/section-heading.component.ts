import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-section-heading',
  template: `
    <h2>
      {{ heading }}
      <svg *ngIf="underline" viewBox="0 0 150 10" preserveAspectRatio="none" aria-hidden="true"><path d="M2 8C45 2 100 1 148 5"/></svg>
    </h2>
    <p>{{ intro }}</p>
  `,
  styles: `
    :host { display: block; margin-bottom: clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem); text-align: center; }
    h2 { font-size: var(--text-xl); }
    h2:has(svg) { position: relative; width: fit-content; margin-inline: auto; padding-bottom: .9rem; }
    svg { position: absolute; bottom: 0; left: 0; width: 100%; height: .6rem; fill: none; stroke: var(--timeline); stroke-width: 3.5; stroke-linecap: round; overflow: visible; }
    path { vector-effect: non-scaling-stroke; }
    p { margin: .6rem auto 0; max-width: 52rem; color: var(--ink-soft); font-size: 1.125rem; line-height: 1.55; text-wrap: balance; }
  `
})
export class SectionHeadingComponent {
  @Input({required: true}) heading = '';
  @Input({required: true}) intro = '';
  /** Draws a pen stroke under the heading. */
  @Input() underline = false;
}
