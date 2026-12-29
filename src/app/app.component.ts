import {Component} from '@angular/core';
import {ThemeService} from './core/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  constructor(theme: ThemeService) {
    theme.watch();
  }
}
