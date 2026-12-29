import {Component} from '@angular/core';
import {LanguageService} from '../../core/language.service';
import {ResumePreviewService} from '../../core/resume-preview.service';
import {SOCIALS} from '../../data/socials.data';
import {UI} from '../../data/ui.data';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  protected readonly ui = UI;
  protected readonly socials = SOCIALS;
  protected readonly year = new Date().getFullYear();

  constructor(protected readonly lang: LanguageService,
              protected readonly resume: ResumePreviewService) {}
}
