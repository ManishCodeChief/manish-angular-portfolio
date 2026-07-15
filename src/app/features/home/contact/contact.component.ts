import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { PROFILE } from '../../../core/data/profile.data';
import { RevealDirective } from '../../../shared/reveal.directive';
import { MagneticDirective } from '../../../shared/magnetic.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, RevealDirective, MagneticDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  readonly profile = PROFILE;

  name = '';
  email = '';
  message = '';

  readonly submitted = signal(false);

  /**
   * No backend is wired up yet — this composes a mailto: so the message
   * still reaches the inbox directly. Swap this for an API/service call
   * once a contact endpoint exists.
   */
  onSubmit(): void {
    const subject = encodeURIComponent(`Portfolio enquiry from ${this.name || 'a visitor'}`);
    const body = encodeURIComponent(
      `${this.message}\n\n— ${this.name || 'Anonymous'} (${this.email || 'no email provided'})`
    );
    window.location.href = `mailto:${this.profile.email}?subject=${subject}&body=${body}`;
    this.submitted.set(true);
  }
}
