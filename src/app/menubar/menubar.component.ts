import {Component} from '@angular/core';

@Component({
  selector: 'app-menubar',
  templateUrl: './menubar.component.html',
  styleUrl: './menubar.component.css'
})
export class MenubarComponent {

  protected readonly aLinks: { text: string; href: string; icon: string } []

  constructor() {
    this.aLinks = [
      {text: 'THITIKORN SDE.', href: '#top', icon: 'home'},
      {text: 'Skill/Detail', href: '#skills', icon: 'skills'},
      {text: 'About graduation', href: '#about', icon: 'graduation'},
      {text: 'Public Applications', href: '#apps', icon: 'apps'},
      {text: 'Contact', href: '#contact', icon: 'contact'},
    ]
  }
}
