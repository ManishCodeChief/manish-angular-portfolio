import { Directive, ElementRef, HostListener, inject } from '@angular/core';
import { gsap } from 'gsap';

/**
 * Effortless 3D tilt for cards — the card leans gently toward the cursor and
 * a soft light follows via --mx/--my (see .tilt-sheen in shared styles).
 * Usage: <a class="glass-card" appTilt>...</a>
 */
@Directive({
  selector: '[appTilt]',
  standalone: true,
  host: {
    style: 'transform-style: preserve-3d; perspective: 900px;',
  },
})
export class TiltDirective {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly maxTilt = 6;

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    const node = this.el.nativeElement;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * this.maxTilt * 2;
    const rotateX = (0.5 - py) * this.maxTilt * 2;

    gsap.to(node, {
      rotateX,
      rotateY,
      duration: 0.5,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    node.style.setProperty('--mx', `${px * 100}%`);
    node.style.setProperty('--my', `${py * 100}%`);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    gsap.to(this.el.nativeElement, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'power3.out',
    });
  }
}
