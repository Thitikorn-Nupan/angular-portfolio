import {Component, ElementRef, Input, OnChanges, ViewChild} from '@angular/core';
import {LanguageService} from '../../core/language.service';
import {Screenshot} from '../../data/projects.data';
import {UI} from '../../data/ui.data';
import {DialogComponent} from '../dialog/dialog.component';

@Component({
  selector: 'app-image-gallery',
  templateUrl: './image-gallery.component.html',
  styleUrl: './image-gallery.component.css'
})
export class ImageGalleryComponent implements OnChanges {
  @Input({required: true}) images: Screenshot[] = [];
  @ViewChild('stage', {static: true}) private stage!: ElementRef<HTMLElement>;
  @ViewChild('viewer', {static: true}) private viewer!: DialogComponent;
  protected readonly ui = UI;
  protected index = 0;
  protected isLoading = true;
  protected hasError = false;

  constructor(protected readonly lang: LanguageService) {}

  ngOnChanges(): void {
    this.index = 0;
    this.isLoading = true;
    this.hasError = false;
  }

  protected openFull(): void {
    this.viewer.open();
    // Focus the image, so the arrow and scroll keys work straight away.
    this.stage.nativeElement.focus();
  }

  protected step(offset: number): void {
    this.index = (this.index + offset + this.images.length) % this.images.length;
    this.isLoading = true;
    this.hasError = false;
    this.stage.nativeElement.scrollTop = 0;
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.stopPropagation();
    this.step(event.key === 'ArrowLeft' ? -1 : 1);
  }

  protected onLoad(): void {
    this.isLoading = false;
    // Fetch the next one ahead of time so stepping feels instant.
    new Image().src = this.images[(this.index + 1) % this.images.length].src;
  }

  protected onError(): void {
    this.isLoading = false;
    this.hasError = true;
  }
}
