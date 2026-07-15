import {
  AfterViewChecked,
  Component,
  ElementRef,
  HostListener,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';

import { CommandPaletteService } from '../../core/services/command-palette.service';
import { PROFILE } from '../../core/data/profile.data';
import { PROJECTS } from '../../core/data/projects.data';

type Group = 'Navigate' | 'Projects' | 'Connect';

interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  group: Group;
  run: () => void;
}

/**
 * Global Cmd+K / Ctrl+K quick-nav overlay. Lives once in app.component so it
 * works from any route. Filtering is a plain case-insensitive substring
 * match against label + hint — no fuzzy-search dependency needed for a list
 * this small.
 */
@Component({
  selector: 'app-command-palette',
  standalone: true,
  templateUrl: './command-palette.component.html',
  styleUrl: './command-palette.component.scss',
})
export class CommandPaletteComponent implements AfterViewChecked {
  private readonly router = inject(Router);
  readonly palette = inject(CommandPaletteService);

  readonly query = signal('');
  readonly activeIndex = signal(0);

  @ViewChild('queryInput') private queryInputRef?: ElementRef<HTMLInputElement>;
  private focusPending = false;

  private readonly items: PaletteItem[] = [
    { id: 'nav-top', label: 'Home', hint: 'Back to the top', group: 'Navigate', run: () => this.goFragment('top') },
    { id: 'nav-about', label: 'About', hint: 'Who I am', group: 'Navigate', run: () => this.goFragment('about') },
    { id: 'nav-skills', label: 'Skills', hint: 'Stack & tools', group: 'Navigate', run: () => this.goFragment('skills') },
    { id: 'nav-experience', label: 'Experience', hint: 'Work history', group: 'Navigate', run: () => this.goFragment('experience') },
    { id: 'nav-projects', label: 'All projects', hint: 'Full archive', group: 'Navigate', run: () => this.router.navigate(['/projects']) },
    { id: 'nav-contact', label: 'Contact', hint: 'Get in touch', group: 'Navigate', run: () => this.goFragment('contact') },
    ...PROJECTS.filter((p) => p.published).map((p) => ({
      id: `project-${p.id}`,
      label: p.name,
      hint: p.tagline,
      group: 'Projects' as Group,
      run: () => this.router.navigate(['/projects', p.id]),
    })),
    { id: 'connect-email', label: 'Email me', hint: PROFILE.email, group: 'Connect', run: () => this.goExternal(PROFILE.links.email) },
    { id: 'connect-linkedin', label: 'LinkedIn', hint: 'Connect on LinkedIn', group: 'Connect', run: () => this.goExternal(PROFILE.links.linkedin) },
    { id: 'connect-github', label: 'GitHub', hint: 'See the code', group: 'Connect', run: () => this.goExternal(PROFILE.links.github) },
  ];

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.items;
    return this.items.filter(
      (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
    );
  });

  readonly groups = computed<{ group: Group; items: PaletteItem[] }[]>(() => {
    const list = this.filtered();
    const order: Group[] = ['Navigate', 'Projects', 'Connect'];
    return order
      .map((group) => ({ group, items: list.filter((i) => i.group === group) }))
      .filter((g) => g.items.length > 0);
  });

  @HostListener('document:keydown', ['$event'])
  onGlobalKeydown(event: KeyboardEvent): void {
    const isToggle = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
    if (isToggle) {
      event.preventDefault();
      this.palette.toggle();
      if (this.palette.isOpen()) {
        this.resetAndFocus();
      }
      return;
    }

    if (!this.palette.isOpen()) return;

    if (event.key === 'Escape') {
      this.palette.close();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.move(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.move(-1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      this.activate();
    }
  }

  ngAfterViewChecked(): void {
    if (this.focusPending && this.queryInputRef) {
      this.queryInputRef.nativeElement.focus();
      this.focusPending = false;
    }
  }

  onQueryChange(value: string): void {
    this.query.set(value);
    this.activeIndex.set(0);
  }

  select(index: number): void {
    this.activeIndex.set(index);
    this.activate();
  }

  close(): void {
    this.palette.close();
  }

  private resetAndFocus(): void {
    this.query.set('');
    this.activeIndex.set(0);
    this.focusPending = true;
  }

  private move(delta: number): void {
    const flat = this.groups().flatMap((g) => g.items);
    if (!flat.length) return;
    const next = (this.activeIndex() + delta + flat.length) % flat.length;
    this.activeIndex.set(next);
  }

  private activate(): void {
    const flat = this.groups().flatMap((g) => g.items);
    const item = flat[this.activeIndex()];
    if (!item) return;
    item.run();
    this.palette.close();
  }

  private goFragment(fragment: string): void {
    this.router.navigate(['/'], { fragment });
  }

  private goExternal(url: string): void {
    window.open(url, url.startsWith('mailto:') || url.startsWith('tel:') ? '_self' : '_blank', 'noopener');
  }

  /** Flat index of an item across groups — used by the template to mark the active row. */
  flatIndexOf(group: Group, indexInGroup: number): number {
    const groups = this.groups();
    let offset = 0;
    for (const g of groups) {
      if (g.group === group) return offset + indexInGroup;
      offset += g.items.length;
    }
    return -1;
  }
}
