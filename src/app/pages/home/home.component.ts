import { Component } from '@angular/core';

import { HeroComponent } from '../../features/home/hero/hero.component';
import { AboutComponent } from '../../features/home/about/about.component';
import { SkillsComponent } from '../../features/home/skills/skills.component';
import { ExperienceComponent } from '../../features/home/experience/experience.component';
import { FeaturedProjectsComponent } from '../../features/home/featured-projects/featured-projects.component';
import { ContactComponent } from '../../features/home/contact/contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    FeaturedProjectsComponent,
    ContactComponent,
  ],
  templateUrl: './home.component.html',
})
export class HomeComponent {}
