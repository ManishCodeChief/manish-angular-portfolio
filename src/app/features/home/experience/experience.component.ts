import { Component } from '@angular/core';

import { EXPERIENCE } from '../../../core/data/experience.data';
import { findTechIcon, monogramFor, TechIcon } from '../../../core/data/tech-icons.data';
import { RevealDirective } from '../../../shared/reveal.directive';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  readonly experience = EXPERIENCE;

  /** Brand mark for a stack label, or undefined if none exists — template
   *  falls back to a monogram badge in that case. */
  techIcon(label: string): TechIcon | undefined {
    return findTechIcon(label);
  }

  monogram(label: string): { initials: string; colorVar: string } {
    return monogramFor(label);
  }
}
