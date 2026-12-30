import {Component, EventEmitter, Output} from '@angular/core';
import {LanguageService} from '../../core/language.service';
import {Skill, SkillCategory, SKILLS} from '../../data/skills.data';
import {UI} from '../../data/ui.data';

const {screen, system, data, teamwork} = UI.skillStages;
const inCategory = (category: SkillCategory): Skill[] => SKILLS.filter(skill => skill.category === category);

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  @Output() readonly openSkill = new EventEmitter<Skill>();
  protected readonly ui = UI;

  /** In the order an app works: the screen, the system behind it, then the data. */
  protected readonly stages = [
    {
      ...screen,
      drawing: 'screen',
      groups: [
        {name: screen.frontend, skills: inCategory('frontend')},
        {name: screen.mobile, skills: inCategory('mobile')}
      ]
    },
    {...system, drawing: 'system', groups: [{name: system.backend, skills: inCategory('backend')}]},
    {...data, drawing: 'data', groups: [{name: data.database, skills: inCategory('database')}]}
  ];

  protected readonly teamwork = {...teamwork, skills: inCategory('tools')};

  constructor(protected readonly lang: LanguageService) {}
}
