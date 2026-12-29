import {Component, ViewChild} from '@angular/core';
import {LanguageService} from '../../core/language.service';
import {Project} from '../../data/projects.data';
import {UI} from '../../data/ui.data';
import {DialogComponent} from '../../shared/dialog/dialog.component';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrl: '../detail.css'
})
export class ProjectDetailComponent {
  @ViewChild(DialogComponent, {static: true}) private dialog!: DialogComponent;
  protected readonly ui = UI;
  protected project?: Project;

  constructor(protected readonly lang: LanguageService) {}

  open(project: Project): void {
    this.project = project;
    this.dialog.open();
  }
}
