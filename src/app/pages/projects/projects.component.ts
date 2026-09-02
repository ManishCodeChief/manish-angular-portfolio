import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PROJECTS } from '../../core/data/projects.data';
import { Project } from '../../core/models/project.model';
import { RevealDirective } from '../../shared/reveal.directive';
import { TiltDirective } from '../../shared/tilt.directive';
import { ProjectArtComponent } from '../../shared/project-art/project-art.component';
import { categoryColorVar } from '../../core/utils/category-color';

type Filter = 'All' | Project['category'];

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink, RevealDirective, TiltDirective, ProjectArtComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  private readonly all = PROJECTS.filter((p) => p.published);

  readonly filters: Filter[] = ['All', 'Fintech', 'Enterprise', 'Freelance'];
  readonly activeFilter = signal<Filter>('All');
  readonly categoryColorVar = categoryColorVar;

  readonly projects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'All' ? this.all : this.all.filter((p) => p.category === filter);
  });

  setFilter(filter: Filter): void {
    this.activeFilter.set(filter);
  }
}
