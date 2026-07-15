import {
  AfterViewInit,
  Component,
  HostListener,
  OnDestroy,
  inject,
  signal,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Subscription, filter } from 'rxjs';

import { PROFILE } from '../../core/data/profile.data';
import { MagneticDirective } from '../../shared/magnetic.directive';
import { CommandPaletteService } from '../../core/services/command-palette.service';

interface NavLink {
  label: string;
  path: string;
  fragment?: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MagneticDirective],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  readonly profile = PROFILE;
  readonly palette = inject(CommandPaletteService);
  readonly isScrolled = signal(false);
  readonly isMenuOpen = signal(false);

  /** Id of the section currently in view — drives the underline for the
   *  fragment links. routerLinkActive alone can't do this: every fragment
   *  link shares the same `/` route, so it would light every one of them up
   *  at once. A real scroll-spy is the only correct fix. */
  readonly activeFragment = signal<string | null>(null);

  readonly links: NavLink[] = [
    { label: 'About', path: '/', fragment: 'about' },
    { label: 'Skills', path: '/', fragment: 'skills' },
    { label: 'Experience', path: '/', fragment: 'experience' },
    { label: 'Projects', path: '/projects' },
    { label: 'Contact', path: '/', fragment: 'contact' },
  ];

  private readonly router = inject(Router);
  private observer?: IntersectionObserver;
  private routerSub?: Subscription;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 24);
  }

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  ngAfterViewInit(): void {
    this.setupScrollSpy();
    // Sections mount/unmount as the router swaps routes — re-observe whenever
    // navigation settles so the spy keeps working after leaving /projects.
    this.routerSub = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => setTimeout(() => this.setupScrollSpy(), 60));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.routerSub?.unsubscribe();
  }

  private setupScrollSpy(): void {
    this.observer?.disconnect();

    const ids = this.links.map((link) => link.fragment).filter((id): id is string => !!id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    if (!sections.length) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length) {
          this.activeFragment.set(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((section) => this.observer!.observe(section));
  }
}
