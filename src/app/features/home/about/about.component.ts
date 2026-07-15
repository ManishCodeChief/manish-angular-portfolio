import { Component } from '@angular/core';

import { PROFILE } from '../../../core/data/profile.data';
import { EDUCATION } from '../../../core/data/experience.data';
import { RevealDirective } from '../../../shared/reveal.directive';
import { TiltDirective } from '../../../shared/tilt.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RevealDirective, TiltDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly profile = PROFILE;
  readonly education = EDUCATION;

  readonly principles = [
    {
      title: 'Migration-grade discipline',
      copy: 'Framework upgrades touch every layer of an app. I treat build tooling, module boundaries, and dependency graphs as first-class engineering problems, not chores.',
    },
    {
      title: 'Reactive by default',
      copy: 'RxJS and NgRx aren’t just state tools — they’re how I model data flow so UI stays predictable under real-world load and race conditions.',
    },
    {
      title: 'Built for regulated systems',
      copy: 'KYC, bank verification, merchant onboarding — years in fintech taught me to design forms and flows that hold up under compliance scrutiny.',
    },
  ];
}
