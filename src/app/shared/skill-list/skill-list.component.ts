import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Skill} from '../../data/skills.data';

/** Row of skill buttons. */
@Component({
  selector: 'app-skill-list',
  templateUrl: './skill-list.component.html',
  styleUrl: './skill-list.component.css'
})
export class SkillListComponent {
  @Input({required: true}) skills: Skill[] = [];
  @Output() readonly openSkill = new EventEmitter<Skill>();
}
