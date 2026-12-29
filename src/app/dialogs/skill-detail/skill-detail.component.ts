import {Component, ViewChild} from '@angular/core';
import {LanguageService} from '../../core/language.service';
import {Skill} from '../../data/skills.data';
import {UI} from '../../data/ui.data';
import {DialogComponent} from '../../shared/dialog/dialog.component';

@Component({
  selector: 'app-skill-detail',
  templateUrl: './skill-detail.component.html',
  styleUrl: '../detail.css'
})
export class SkillDetailComponent {
  @ViewChild(DialogComponent, {static: true}) private dialog!: DialogComponent;
  protected readonly ui = UI;
  protected skill?: Skill;

  constructor(protected readonly lang: LanguageService) {}

  open(skill: Skill): void {
    this.skill = skill;
    this.dialog.open();
  }
}
