import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';

import { PROFILE } from '../../../core/data/profile.data';
import { MagneticDirective } from '../../../shared/magnetic.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, MagneticDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  readonly profile = PROFILE;
  readonly currentRoleIndex = signal(0);

  /** Scrolling terminal-style status ticker — a bit of real personality
   *  instead of decorative blur. Content mirrors what's actually shipping. */
  readonly logLines = [
    'Log> migrating payout-portal-fe: Angular 13 → 19',
    'Log> resolving Ivy strict-mode compilation errors',
    'Log> auditing 60+ package versions for the upgrade',
    'Log> building KYC document upload flow',
    'Log> reviewing bank verification workflow',
    'Log> status: deep-work-mode',
  ];

  @ViewChild('eyebrow') eyebrowRef?: ElementRef<HTMLElement>;
  @ViewChild('title') titleRef?: ElementRef<HTMLElement>;
  @ViewChild('roleLine') roleLineRef?: ElementRef<HTMLElement>;
  @ViewChild('summary') summaryRef?: ElementRef<HTMLElement>;
  @ViewChild('actions') actionsRef?: ElementRef<HTMLElement>;
  @ViewChild('stats') statsRef?: ElementRef<HTMLElement>;
  @ViewChild('spotlight') spotlightRef?: ElementRef<HTMLElement>;

  private roleTimer?: ReturnType<typeof setInterval>;

  /** Eases the hero spotlight toward the cursor — cheap, GPU-friendly. */
  onHeroMouseMove(event: MouseEvent): void {
    const node = this.spotlightRef?.nativeElement;
    const host = (event.currentTarget as HTMLElement) ?? undefined;
    if (!node || !host) return;

    const rect = host.getBoundingClientRect();
    const xPct = ((event.clientX - rect.left) / rect.width) * 100;
    const yPct = ((event.clientY - rect.top) / rect.height) * 100;

    gsap.to(node, {
      '--spot-x': `${xPct}%`,
      '--spot-y': `${yPct}%`,
      duration: 0.6,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  }

  get currentRole(): string {
    return this.profile.roles[this.currentRoleIndex()];
  }

  ngAfterViewInit(): void {
    this.playEntrance();
    this.startRoleRotation();
  }

  ngOnDestroy(): void {
    if (this.roleTimer) {
      clearInterval(this.roleTimer);
    }
  }

  private playEntrance(): void {
    const targets = [
      this.eyebrowRef,
      this.titleRef,
      this.roleLineRef,
      this.summaryRef,
      this.actionsRef,
      this.statsRef,
    ]
      .map((ref) => ref?.nativeElement)
      .filter((el): el is HTMLElement => !!el);

    if (!targets.length) {
      return;
    }

    gsap.set(targets, { opacity: 0, y: 26 });
    gsap.to(targets, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.12,
      delay: 0.15,
    });
  }

  private startRoleRotation(): void {
    const roleEl = this.roleLineRef?.nativeElement;

    this.roleTimer = setInterval(() => {
      if (roleEl) {
        gsap.to(roleEl, {
          opacity: 0,
          y: -10,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => {
            this.currentRoleIndex.update((i) => (i + 1) % this.profile.roles.length);
            gsap.fromTo(
              roleEl,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
            );
          },
        });
      } else {
        this.currentRoleIndex.update((i) => (i + 1) % this.profile.roles.length);
      }
    }, 2600);
  }
}
