import { Injectable, signal } from '@angular/core';

/**
 * Tiny bit of shared state so any component (navbar button, global Cmd+K
 * listener, the palette itself) can open/close the command palette without
 * wiring up @Output chains through app.component.
 */
@Injectable({ providedIn: 'root' })
export class CommandPaletteService {
  readonly isOpen = signal(false);

  open(): void {
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }

  toggle(): void {
    this.isOpen.update((open) => !open);
  }
}
