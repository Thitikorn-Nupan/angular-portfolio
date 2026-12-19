import {Injectable} from '@angular/core';
import {Subject} from 'rxjs';

@Injectable({providedIn: 'root'})
export class ResumePreviewService {
  private readonly openRequests = new Subject<void>();
  readonly openRequests$ = this.openRequests.asObservable();

  open(): void {
    this.openRequests.next();
  }
}
