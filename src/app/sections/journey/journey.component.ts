import {Component, EventEmitter, Output} from '@angular/core';
import {LanguageService} from '../../core/language.service';
import {EDUCATIONS, JOBS} from '../../data/experience.data';
import {Skill, SKILLS} from '../../data/skills.data';
import {UI} from '../../data/ui.data';

@Component({
  selector: 'app-journey',
  templateUrl: './journey.component.html',
  styleUrl: './journey.component.css'
})
export class JourneyComponent {
  @Output() readonly openSkill = new EventEmitter<Skill>();
  protected readonly ui = UI;
  protected readonly jobs = JOBS.map(job => ({
    ...job,
    skills: job.skills.flatMap(name => SKILLS.find(skill => skill.name === name) ?? [])
  }));
  protected readonly educations = EDUCATIONS;

  constructor(protected readonly lang: LanguageService) {}
}
