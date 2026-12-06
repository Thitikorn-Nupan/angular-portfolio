import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skill-badges',
  templateUrl: './skill-badges.component.html',
  styleUrl: './skill-badges.component.css'
})
export class SkillBadgesComponent {
  @Input() value = '';

  protected get badges(): string[] {
    return Array.from(this.value.matchAll(/"((?:[^"\\]|\\.)*)"/g))
      .map((match) => match[1]
        .replace(/\\"/g, '"')
        .replace(/<br\s*\/?>/gi, '')
        .trim())
      .filter(Boolean);
  }
}
