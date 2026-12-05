import {AfterViewInit, Component, ElementRef, OnDestroy, ViewChild} from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent implements AfterViewInit, OnDestroy {
  @ViewChild('pdfPages') private pdfPages?: ElementRef<HTMLDivElement>;
  protected readonly description: string = 'AROUND THE WEB & RESUME';
  protected readonly resumeUrl = 'assets/pdf/resume.pdf';
  protected isResumePreviewOpen = false;
  protected isPdfLoading = false;
  protected pdfError = '';
  protected pdfZoom = 1;
  private renderId = 0;
  protected readonly aLinks: {
    href: string,
    label: string,
    icon: string,
    type?: string
  }[]

  constructor() {
    this.aLinks = [
      {href: 'https://www.facebook.com/mr.thitikorn.nupan/', label: 'Facebook', icon: 'facebook'},
      {href: 'https://www.linkedin.com/in/thitikorn-nupan/', label: 'LinkedIn', icon: 'linkedin'},
      {href: 'https://github.com/thitikorn-nupan', label: 'GitHub', icon: 'github'},
      {href: this.resumeUrl, label: 'Resume', icon: 'file', type: 'resume'},
    ]
  }

  protected openResumePreview(): void {
    this.isResumePreviewOpen = true;
    this.pdfError = '';
    this.pdfZoom = 1;
    setTimeout(() => this.renderPdf(), 0);
  }

  protected closeResumePreview(): void {
    this.isResumePreviewOpen = false;
    this.renderId++;
    this.isPdfLoading = false;
  }

  protected zoomIn(): void {
    this.pdfZoom = Math.min(2.5, Number((this.pdfZoom + 0.25).toFixed(2)));
    this.renderPdf();
  }

  protected zoomOut(): void {
    this.pdfZoom = Math.max(0.75, Number((this.pdfZoom - 0.25).toFixed(2)));
    this.renderPdf();
  }

  protected resetZoom(): void {
    this.pdfZoom = 1;
    this.renderPdf();
  }

  ngAfterViewInit(): void {
    if (this.isResumePreviewOpen) {
      this.renderPdf();
    }
  }

  ngOnDestroy(): void {
    this.renderId++;
  }

  private async renderPdf(): Promise<void> {
    const pagesContainer = this.pdfPages?.nativeElement;
    if (!this.isResumePreviewOpen || !pagesContainer) {
      return;
    }

    const currentRenderId = ++this.renderId;
    this.isPdfLoading = true;
    this.pdfError = '';
    pagesContainer.replaceChildren();

    try {
      const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
      pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/legacy/build/pdf.worker.mjs', import.meta.url).toString();
      const pdf = await pdfjsLib.getDocument({url: this.resumeUrl}).promise;
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        if (currentRenderId !== this.renderId || !this.isResumePreviewOpen) {
          return;
        }

        const page = await pdf.getPage(pageNumber);
        const baseViewport = page.getViewport({scale: 1});
        const availableWidth = Math.max(pagesContainer.clientWidth - 24, 280);
        const scale = Math.min((availableWidth / baseViewport.width) * this.pdfZoom, 3.75);
        const viewport = page.getViewport({scale});
        const canvas = document.createElement('canvas');
        canvas.className = 'pdf-page-canvas';
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        canvas.setAttribute('aria-label', `Resume page ${pageNumber}`);
        pagesContainer.appendChild(canvas);

        const context = canvas.getContext('2d');
        if (!context) {
          throw new Error('Canvas is not supported by this browser.');
        }

        await page.render({canvas, canvasContext: context, viewport}).promise;
      }
    } catch {
      this.pdfError = 'Unable to load the preview. Please use Download PDF to view the document.';
    } finally {
      if (currentRenderId === this.renderId) {
        this.isPdfLoading = false;
      }
    }
  }
}
