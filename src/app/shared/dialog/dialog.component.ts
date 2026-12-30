import {Component, ElementRef, EventEmitter, Input, Output, ViewChild} from '@angular/core';
import {LanguageService} from '../../core/language.service';
import {UI} from '../../data/ui.data';

const EXIT_MS = 150;

/** Native modal dialog: the browser handles focus, Escape and stacking. */
@Component({
  selector: 'app-dialog',
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.css'
})
export class DialogComponent {
  @Input({required: true}) heading = '';
  @Input() logo?: string;
  @Input() size: 'small' | 'medium' | 'large' | 'full' = 'medium';
  @Output() readonly closed = new EventEmitter<void>();
  @ViewChild('dialog', {static: true}) private dialogRef!: ElementRef<HTMLDialogElement>;
  @ViewChild('body', {static: true}) private bodyRef!: ElementRef<HTMLElement>;
  protected readonly ui = UI;
  private closeTimer?: number;

  constructor(protected readonly lang: LanguageService) {}

  open(): void {
    const dialog = this.dialogRef.nativeElement;
    window.clearTimeout(this.closeTimer);
    if (!dialog.open) dialog.showModal();
    this.bodyRef.nativeElement.scrollTop = 0;
    void dialog.offsetWidth; // Commit the closed style first, so the transition runs.
    dialog.classList.add('is-open');
  }

  close(immediately = false): void {
    const dialog = this.dialogRef.nativeElement;
    dialog.classList.remove('is-open');
    window.clearTimeout(this.closeTimer);
    if (immediately) {
      dialog.close();
    } else {
      this.closeTimer = window.setTimeout(() => dialog.close(), EXIT_MS);
    }
  }

  protected onCancel(event: Event): void {
    event.preventDefault();
    this.close();
  }

  protected onClosed(): void {
    this.dialogRef.nativeElement.classList.remove('is-open');
    this.closed.emit();
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialogRef.nativeElement) this.close();
  }
}
