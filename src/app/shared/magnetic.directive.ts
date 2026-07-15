import { Directive, ElementRef, HostListener, inject } from '@angular/core';
import { gsap } from 'gsap';

/**
 * Subtle "magnetic" hover effect for primary CTAs — the element eases
 * toward the cursor within its bounds, then springs back on leave.
 * Usage: <button appMagnetic class="btn btn-primary">Hire me</button>
 */
@Directive({
  selector: '[appMagnetic]',
  standalone: true,
})
export class MagneticDirective {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly strength = 0.35;

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    const rect = this.el.nativeElement.getBoundingClientRect();
    const relX = event.clientX - rect.left - rect.width / 2;
    const relY = event.clientY - rect.top - rect.height / 2;

    gsap.to(this.el.nativeElement, {
      x: relX * this.strength,
      y: relY * this.strength,
      duration: 0.5,
      ease: 'power3.out',
    });
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    gsap.to(this.el.nativeElement, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: 'back.out(1.6)',
    });
  }
}
