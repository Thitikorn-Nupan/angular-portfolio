import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {AppComponent} from './app.component';
import {ProjectDetailComponent} from './dialogs/project-detail/project-detail.component';
import {ResumeViewerComponent} from './dialogs/resume-viewer/resume-viewer.component';
import {SkillDetailComponent} from './dialogs/skill-detail/skill-detail.component';
import {FooterComponent} from './layout/footer/footer.component';
import {NavbarComponent} from './layout/navbar/navbar.component';
import {HeroComponent} from './sections/hero/hero.component';
import {JourneyComponent} from './sections/journey/journey.component';
import {ProjectsComponent} from './sections/projects/projects.component';
import {SkillsComponent} from './sections/skills/skills.component';
import {DialogComponent} from './shared/dialog/dialog.component';
import {ImageGalleryComponent} from './shared/image-gallery/image-gallery.component';
import {RatingComponent} from './shared/rating/rating.component';
import {RevealDirective} from './shared/reveal.directive';
import {SectionHeadingComponent} from './shared/section-heading/section-heading.component';
import {SkillListComponent} from './shared/skill-list/skill-list.component';
import {SwitchPopupComponent} from './shared/switch-popup/switch-popup.component';
import {TopicLinksComponent} from './shared/topic-links/topic-links.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    HeroComponent,
    ProjectsComponent,
    JourneyComponent,
    SkillsComponent,
    SkillDetailComponent,
    ProjectDetailComponent,
    ResumeViewerComponent,
    DialogComponent,
    ImageGalleryComponent,
    RatingComponent,
    RevealDirective,
    SectionHeadingComponent,
    SkillListComponent,
    SwitchPopupComponent,
    TopicLinksComponent
  ],
  imports: [BrowserModule],
  bootstrap: [AppComponent]
})
export class AppModule {
}
