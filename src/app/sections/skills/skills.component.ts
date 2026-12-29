import {Component, EventEmitter, Output} from '@angular/core';
import {LanguageService} from '../../core/language.service';
import {Skill, SkillCategory, SKILLS} from '../../data/skills.data';
import {UI} from '../../data/ui.data';

const ORDER: SkillCategory[] = ['backend', 'frontend', 'mobile', 'database', 'tools'];

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  @Output() readonly openSkill = new EventEmitter<Skill>();
  protected readonly ui = UI;
  protected readonly groups = ORDER.map(category => ({
    ...UI.categories[category],
    skills: SKILLS.filter(skill => skill.category === category)
  }));

  constructor(protected readonly lang: LanguageService) {}
}
