import {Component, ElementRef, OnDestroy, ViewChild} from '@angular/core';
import {Subscription} from 'rxjs';
import {LanguageService} from '../../core/language.service';
import {ResumePreviewService} from '../../core/resume-preview.service';
import {UI} from '../../data/ui.data';
import {DialogComponent} from '../../shared/dialog/dialog.component';

const ACCESS_CODE = '3636';

/** Access-code prompt followed by the PDF preview. */
@Component({
  selector: 'app-resume-viewer',
  templateUrl: './resume-viewer.component.html',
  styleUrl: './resume-viewer.component.css'
})
export class ResumeViewerComponent implements OnDestroy {
  @ViewChild('gate', {static: true}) private gate!: DialogComponent;
  @ViewChild('viewer', {static: true}) private viewer!: DialogComponent;
  @ViewChild('codeInput', {static: true}) private codeInput!: ElementRef<HTMLInputElement>;
  @ViewChild('pages', {static: true}) private pages!: ElementRef<HTMLElement>;

  protected readonly ui = UI;
  protected readonly resumeUrl = new URL('assets/pdf/resume.pdf', document.baseURI).toString();
  protected code = '';
  protected isCodeWrong = false;
  protected isLoading = false;
  protected hasError = false;
  protected zoom = 1;
  private renderId = 0;
  private readonly openRequests: Subscription;

  constructor(protected readonly lang: LanguageService, resumePreview: ResumePreviewService) {
    this.openRequests = resumePreview.openRequests$.subscribe(() => this.openGate());
  }

  ngOnDestroy(): void {
    this.renderId++;
    this.openRequests.unsubscribe();
  }

  protected onCodeInput(): void {
    const input = this.codeInput.nativeElement;
    this.code = input.value = input.value.replace(/\D/g, '').slice(0, 4);
    this.isCodeWrong = false;
  }

  protected submitCode(): void {
    if (this.code.length !== 4) return;
    const isCorrect = this.code === ACCESS_CODE;
    this.clearCode();

    if (!isCorrect) {
      this.isCodeWrong = true;
      this.codeInput.nativeElement.focus();
      return;
    }
    // Closed at once, so focus returns to the opener before the viewer takes it.
    this.gate.close(true);
    this.zoom = 1;
    this.viewer.open();
    void this.render();
  }

  protected setZoom(zoom: number): void {
    this.zoom = Math.min(2.5, Math.max(.75, zoom));
    void this.render();
  }

  private openGate(): void {
    this.clearCode();
    this.isCodeWrong = false;
    this.gate.open();
    this.codeInput.nativeElement.focus();
  }

  private clearCode(): void {
    this.code = this.codeInput.nativeElement.value = '';
  }

  private async render(): Promise<void> {
    const container = this.pages.nativeElement;
    const id = ++this.renderId;
    this.isLoading = true;
    this.hasError = false;

    try {
      const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
      pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/legacy/build/pdf.worker.mjs', document.baseURI).toString();
      const pdf = await pdfjs.getDocument({url: this.resumeUrl}).promise;
      const canvases: HTMLCanvasElement[] = [];

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);
        const cssWidth = Math.min(container.clientWidth, 860) * this.zoom;
        const density = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({scale: cssWidth * density / page.getViewport({scale: 1}).width});
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        canvas.style.cssText = `display:block;width:${cssWidth}px;margin:0 auto 1rem`;
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', `${this.lang.t(UI.resume.preview)} ${pageNumber} / ${pdf.numPages}`);
        const canvasContext = canvas.getContext('2d');
        if (!canvasContext) throw new Error('Canvas is not supported by this browser.');
        await page.render({canvas, canvasContext, viewport}).promise;
        if (id !== this.renderId) return;
        canvases.push(canvas);
      }
      container.replaceChildren(...canvases);
    } catch {
      if (id === this.renderId) this.hasError = true;
    } finally {
      if (id === this.renderId) this.isLoading = false;
    }
  }
}
