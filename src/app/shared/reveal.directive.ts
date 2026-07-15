import { AfterViewInit, Directive, ElementRef, Input, OnDestroy, inject } from '@angular/core';

/**
 * Lightweight, dependency-free scroll-reveal directive.
 *
 * Adds `data-reveal` + an optional `data-reveal-delay` attribute, then flips
 * on `.is-visible` the first time the host enters the viewport. Styling for
 * both states lives in styles.scss so every section shares one animation
 * language instead of each component rolling its own.
 *
 * Usage: <div appReveal [revealDelay]="2">...</div>
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements AfterViewInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  @Input() revealDelay?: number;
  @Input() revealThreshold = 0.15;

  ngAfterViewInit(): void {
    const node = this.el.nativeElement;
    node.setAttribute('data-reveal', '');
    if (this.revealDelay) {
      node.setAttribute('data-reveal-delay', String(this.revealDelay));
    }

    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add('is-visible');
            this.observer?.unobserve(node);
          }
        }
      },
      { threshold: this.revealThreshold, rootMargin: '0px 0px -8% 0px' }
    );

    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
