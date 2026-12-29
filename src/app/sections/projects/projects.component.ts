import {Component} from '@angular/core';
import {LanguageService} from '../../core/language.service';
import {PROJECTS} from '../../data/projects.data';
import {UI} from '../../data/ui.data';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  protected readonly ui = UI;
  protected readonly projects = PROJECTS;

  constructor(protected readonly lang: LanguageService) {}
}
