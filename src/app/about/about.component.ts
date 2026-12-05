import {Component} from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  protected readonly description = 'THE JOURNEY';

  protected readonly graduations = [

    {
      timeline: '2019 – 2022',
      major: 'Computer Business',
      nameWork: 'Pateeppaleepol Technological College',
      shortAddressWork: 'Bang Khun Thian, Bangkok, Thailand',
      description: 'This is where my interest in programming began. I practised the fundamentals of Java, PHP, JavaScript, and TypeScript, then applied them to build my first basic web applications.'
    },
    {
      timeline: '2022 – 2026',
      major: 'Computer Science',
      nameWork: 'Rajamangala University of Technology Phra Nakhon (RMUTP)',
      shortAddressWork: 'Dusit, Bangkok, Thailand',
      description: 'I spend much of my time practising programming languages and exploring frameworks. My strongest areas are backend development with Java and Spring Boot, and JavaScript or TypeScript with Node.js. I enjoy learning new technologies and applying them to public projects.'
    },

  ];
}
