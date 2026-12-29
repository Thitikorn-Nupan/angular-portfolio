import {Injectable} from '@angular/core';
import {Subject} from 'rxjs';

export interface SwitchNotice {
  title: string;
  hint: string;
  /** Runs behind the popup, just before it closes. */
  apply: () => void;
}

/** Announces a language or theme change through the "please wait" popup. */
@Injectable({providedIn: 'root'})
export class SwitchingService {
  private readonly requests = new Subject<SwitchNotice>();
  readonly requests$ = this.requests.asObservable();

  announce(notice: SwitchNotice): void {
    this.requests.next(notice);
  }
}
