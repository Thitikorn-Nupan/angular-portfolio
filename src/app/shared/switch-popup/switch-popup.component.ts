import {Component, ElementRef, OnDestroy, ViewChild} from '@angular/core';
import {Subscription} from 'rxjs';
import {SwitchingService, SwitchNotice} from '../../core/switching.service';

/** How long the popup stays up, so there is time to read it. */
const VISIBLE_MS = 1500;
const EXIT_MS = 150;

@Component({
  selector: 'app-switch-popup',
  templateUrl: './switch-popup.component.html',
  styleUrl: './switch-popup.component.css'
})
export class SwitchPopupComponent implements OnDestroy {
  @ViewChild('popup', {static: true}) private popupRef!: ElementRef<HTMLDialogElement>;
  protected notice?: SwitchNotice;
  private readonly requests: Subscription;

  constructor(switching: SwitchingService) {
    this.requests = switching.requests$.subscribe(notice => this.show(notice));
  }

  ngOnDestroy(): void {
    this.requests.unsubscribe();
  }

  private show(notice: SwitchNotice): void {
    const popup = this.popupRef.nativeElement;
    // One change at a time. The theme check simply tries again later.
    if (popup.open) return;

    this.notice = notice;
    popup.showModal();
    void popup.offsetWidth; // Commit the closed style first, so the transition runs.
    popup.classList.add('is-open');

    window.setTimeout(() => {
      notice.apply();
      popup.classList.remove('is-open');
      window.setTimeout(() => popup.close(), EXIT_MS);
    }, VISIBLE_MS);
  }
}
