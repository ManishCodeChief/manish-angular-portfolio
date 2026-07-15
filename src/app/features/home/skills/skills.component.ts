import { Component } from '@angular/core';

import { TECH_ICONS, SKILL_CHIPS } from '../../../core/data/tech-icons.data';
import { RevealDirective } from '../../../shared/reveal.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  readonly icons = TECH_ICONS;
  readonly chipGroups = SKILL_CHIPS;

  /** Split into two rows that drift in opposite directions — denser than a
   *  single strip and a bit of counter-motion that doesn't read as a copy
   *  of any one reference. */
  readonly topRow = TECH_ICONS.slice(0, Math.ceil(TECH_ICONS.length / 2));
  readonly bottomRow = TECH_ICONS.slice(Math.ceil(TECH_ICONS.length / 2));

  /** Cycles a small palette across chip groups instead of one flat color. */
  private readonly dotPalette = [
    'var(--accent)',
    'var(--accent-3)',
    'var(--cat-fintech)',
    'var(--cat-enterprise)',
    'var(--cat-personal)',
  ];

  dotColor(index: number): string {
    return this.dotPalette[index % this.dotPalette.length];
  }
}
