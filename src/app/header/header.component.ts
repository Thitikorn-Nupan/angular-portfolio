import {Component} from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  protected readonly image = 'assets/images/me.png';
  protected readonly description = 'I am a software developer with more than 4 years of experience building web applications. I enjoy working across backend and fullstack development, learning new technologies, and turning ideas into useful products.';
}
