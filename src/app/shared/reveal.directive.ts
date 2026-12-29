import {Directive, ElementRef, Input, NgZone, OnDestroy, OnInit} from '@angular/core';

/**
 * Fades an element in once, the first time it enters the viewport.
 * The motion itself is a CSS transition (.reveal in styles.css).
 * Usage: `appReveal`, or `[appReveal]="index"` to stagger items in a list.
 */
@Directive({selector: '[appReveal]'})
export class RevealDirective implements OnInit, OnDestroy {
  @Input('appReveal') order: number | '' = '';
  private observer?: IntersectionObserver;

  constructor(private readonly host: ElementRef<HTMLElement>, private readonly zone: NgZone) {}

  ngOnInit(): void {
    const element = this.host.nativeElement;
    element.classList.add('reveal');
    element.style.setProperty('--reveal-delay', `${Math.min(Number(this.order), 8) * 40}ms`);

    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(([entry]) => {
        // Also reveal what was jumped past, for example through a menu link.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        element.classList.add('is-visible');
        this.observer?.disconnect();
      }, {rootMargin: '0px 0px -8% 0px'});
      this.observer.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
