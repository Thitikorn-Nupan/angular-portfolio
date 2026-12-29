import {Component, Input} from '@angular/core';
import {LanguageService} from '../../core/language.service';
import {UI} from '../../data/ui.data';

/** Skill topics, each linking to a Google search. */
@Component({
  selector: 'app-topic-links',
  templateUrl: './topic-links.component.html',
  styleUrl: './topic-links.component.css'
})
export class TopicLinksComponent {
  @Input({required: true}) topics: string[] = [];
  /** Short terms laid out side by side instead of one per row. */
  @Input() compact = false;
  protected readonly ui = UI;

  constructor(protected readonly lang: LanguageService) {}

  protected googleSearchUrl(topic: string): string {
    return `https://www.google.com/search?q=${encodeURIComponent(topic)}`;
  }
}
