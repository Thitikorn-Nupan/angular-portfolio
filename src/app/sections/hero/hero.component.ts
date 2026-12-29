import {Component, EventEmitter, Output} from '@angular/core';
import {LanguageService} from '../../core/language.service';
import {ResumePreviewService} from '../../core/resume-preview.service';
import {Skill, SKILLS} from '../../data/skills.data';
import {UI} from '../../data/ui.data';

const MAIN_SKILLS = ['Spring Boot', 'Node.js', 'Angular', 'React'];

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  @Output() readonly openSkill = new EventEmitter<Skill>();
  protected readonly ui = UI;
  protected readonly skills = MAIN_SKILLS.flatMap(name => SKILLS.find(skill => skill.name === name) ?? []);

  constructor(protected readonly lang: LanguageService,
              protected readonly resume: ResumePreviewService) {}
}
