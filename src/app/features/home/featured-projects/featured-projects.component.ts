import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FEATURED_PROJECTS } from '../../../core/data/projects.data';
import { RevealDirective } from '../../../shared/reveal.directive';
import { MagneticDirective } from '../../../shared/magnetic.directive';
import { TiltDirective } from '../../../shared/tilt.directive';
import { ProjectArtComponent } from '../../../shared/project-art/project-art.component';
import { categoryColorVar } from '../../../core/utils/category-color';

@Component({
  selector: 'app-featured-projects',
  standalone: true,
  imports: [RouterLink, RevealDirective, MagneticDirective, TiltDirective, ProjectArtComponent],
  templateUrl: './featured-projects.component.html',
  styleUrl: './featured-projects.component.scss',
})
export class FeaturedProjectsComponent {
  readonly projects = FEATURED_PROJECTS;
  readonly categoryColorVar = categoryColorVar;
}
