import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { PROJECTS } from '../../core/data/projects.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { MagneticDirective } from '../../shared/magnetic.directive';
import { ProjectArtComponent } from '../../shared/project-art/project-art.component';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink, RevealDirective, MagneticDirective, ProjectArtComponent],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent {
  private readonly route = inject(ActivatedRoute);

  private readonly id = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: this.route.snapshot.paramMap.get('id') ?? '' }
  );

  readonly project = computed(() => PROJECTS.find((p) => p.id === this.id() && p.published));

  readonly related = computed(() => {
    const current = this.project();
    if (!current) return [];
    return PROJECTS.filter(
      (p) => p.published && p.id !== current.id && p.category === current.category
    ).slice(0, 2);
  });
}
