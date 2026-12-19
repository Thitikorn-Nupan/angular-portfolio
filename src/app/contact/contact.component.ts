import {AfterViewInit, Component, ElementRef, OnDestroy, ViewChild} from '@angular/core';
import {LanguageService} from '../language.service';
import {ResumePreviewService} from '../resume-preview.service';
import {Subscription} from 'rxjs';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent implements AfterViewInit, OnDestroy {
  @ViewChild('pdfPages') private pdfPages?: ElementRef<HTMLDivElement>;
  @ViewChild('accessCodeInput') private accessCodeInput?: ElementRef<HTMLInputElement>;
  protected readonly currentYear = new Date().getFullYear();
  private readonly resumeAccessCode = '3636';
  protected isResumeGateOpen = false;
  protected accessCode = '';
  protected accessCodeError = '';
  protected get description(): string {
    return this.languageService.language === 'th' ? '\u0e0a\u0e48\u0e2d\u0e07\u0e17\u0e32\u0e07\u0e01\u0e32\u0e23\u0e15\u0e34\u0e14\u0e15\u0e48\u0e2d\u0e41\u0e25\u0e30\u0e40\u0e23\u0e0b\u0e39\u0e40\u0e21\u0e48' : 'AROUND THE WEB & RESUME';
  }

  protected get eyebrow(): string {
    return this.languageService.language === 'th' ? '\u0e21\u0e32\u0e1e\u0e39\u0e14\u0e04\u0e38\u0e22\u0e01\u0e31\u0e19' : "Let's connect";
  }

  protected get intro(): string {
    return this.languageService.language === 'th'
      ? '\u0e15\u0e34\u0e14\u0e15\u0e32\u0e21\u0e1c\u0e25\u0e07\u0e32\u0e19 \u0e15\u0e34\u0e14\u0e15\u0e48\u0e2d\u0e1e\u0e39\u0e14\u0e04\u0e38\u0e22 \u0e2b\u0e23\u0e37\u0e2d\u0e14\u0e32\u0e27\u0e19\u0e4c\u0e42\u0e2b\u0e25\u0e14\u0e40\u0e23\u0e0b\u0e39\u0e40\u0e21\u0e48\u0e02\u0e2d\u0e07\u0e1c\u0e21\u0e44\u0e14\u0e49\u0e08\u0e32\u0e01\u0e0a\u0e48\u0e2d\u0e07\u0e17\u0e32\u0e07\u0e14\u0e49\u0e32\u0e19\u0e25\u0e48\u0e32\u0e07'
      : 'Explore my work, get in touch, or download my resume through the links below.';
  }

  protected get resumeGateTitle(): string {
    return this.languageService.language === 'th' ? '\u0e01\u0e23\u0e2d\u0e01\u0e23\u0e2b\u0e31\u0e2a\u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e14\u0e39\u0e40\u0e23\u0e0b\u0e39\u0e40\u0e21\u0e48' : 'Enter the access code';
  }

  protected get resumeGateDescription(): string {
    return this.languageService.language === 'th' ? '\u0e01\u0e23\u0e2d\u0e01\u0e23\u0e2b\u0e31\u0e2a 4 \u0e2b\u0e25\u0e31\u0e01\u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e14\u0e33\u0e40\u0e19\u0e34\u0e19\u0e01\u0e32\u0e23\u0e14\u0e39\u0e40\u0e2d\u0e01\u0e2a\u0e32\u0e23' : 'Enter the 4-digit code to continue to the resume preview.';
  }

  protected get resumeAccessLabel(): string {
    return this.languageService.language === 'th' ? '\u0e23\u0e2b\u0e31\u0e2a\u0e40\u0e02\u0e49\u0e32\u0e16\u0e36\u0e07' : '4-digit access code';
  }

  protected get resumeGateContinue(): string {
    return this.languageService.language === 'th' ? '\u0e14\u0e39\u0e40\u0e23\u0e0b\u0e39\u0e40\u0e21\u0e48' : 'View resume';
  }

  protected get resumeGateCancel(): string {
    return this.languageService.language === 'th' ? '\u0e22\u0e01\u0e40\u0e25\u0e34\u0e01' : 'Cancel';
  }
  protected readonly resumeUrl = new URL('assets/pdf/resume.pdf', document.baseURI).toString();
  protected isResumePreviewOpen = false;
  protected isPdfLoading = false;
  protected pdfError = '';
  protected pdfZoom = 1;
  private renderId = 0;
  private readonly resumePreviewSubscription: Subscription;
  protected readonly aLinks: {
    href: string,
    label: string,
    icon: string,
    type?: string
  }[]

  constructor(private readonly languageService: LanguageService,
              private readonly resumePreviewService: ResumePreviewService) {
    this.resumePreviewSubscription = resumePreviewService.openRequests$.subscribe(() => this.openResumeGate());
    this.aLinks = [
      {href: 'https://www.facebook.com/thitikornnupan.th', label: 'Facebook', icon: 'facebook'},
      {href: 'https://www.linkedin.com/in/thitikorn-nupan/', label: 'LinkedIn', icon: 'linkedin'},
      {href: 'https://github.com/thitikorn-nupan', label: 'GitHub', icon: 'github'},
      {href: this.resumeUrl, label: 'Preview Resume', icon: 'eye', type: 'resume'},
    ]
  }

  protected openResumePreview(): void {
    this.isResumePreviewOpen = true;
    this.pdfError = '';
    this.pdfZoom = 1;
    setTimeout(() => this.renderPdf(), 0);
  }

  protected requestResumeAccess(): void {
    this.resumePreviewService.open();
  }

  protected onAccessCodeInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.accessCode = input.value.replace(/\D/g, '').slice(0, 4);
    input.value = this.accessCode;
    this.accessCodeError = '';
  }

  protected validateResumeCode(): void {
    if (this.accessCode.length !== 4) return;

    if (this.accessCode === this.resumeAccessCode) {
      this.closeResumeGate();
      this.openResumePreview();
      return;
    }

    this.accessCode = '';
    this.accessCodeError = this.languageService.language === 'th'
      ? '\u0e23\u0e2b\u0e31\u0e2a\u0e44\u0e21\u0e48\u0e16\u0e39\u0e01\u0e15\u0e49\u0e2d\u0e07 \u0e01\u0e23\u0e38\u0e13\u0e32\u0e25\u0e2d\u0e07\u0e2d\u0e35\u0e01\u0e04\u0e23\u0e31\u0e49\u0e07'
      : 'That code doesn’t match. Please try again.';
    window.setTimeout(() => this.accessCodeInput?.nativeElement.focus(), 0);
  }

  protected closeResumeGate(): void {
    this.isResumeGateOpen = false;
    this.accessCode = '';
    this.accessCodeError = '';
  }

  private openResumeGate(): void {
    this.accessCode = '';
    this.accessCodeError = '';
    this.isResumeGateOpen = true;
    window.setTimeout(() => this.accessCodeInput?.nativeElement.focus(), 0);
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
    this.resumePreviewSubscription.unsubscribe();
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
      pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/legacy/build/pdf.worker.mjs', document.baseURI).toString();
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
