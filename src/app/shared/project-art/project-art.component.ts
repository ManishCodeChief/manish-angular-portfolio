import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { Project } from '../../core/models/project.model';
import { categoryColorVar } from '../../core/utils/category-color';
import { rngFromSeed } from '../../core/utils/generative-art';

interface NavItem {
  w: number;
  active: boolean;
}

interface StatCard {
  value: string;
  highlighted: boolean;
}

interface ChartBar {
  x: number;
  y: number;
  w: number;
  h: number;
  highlighted: boolean;
}

interface TableRow {
  y: number;
  w: number;
  highlighted: boolean;
}

type ArtVariant = 'bars' | 'wave' | 'rows';

/**
 * Generates a small abstract "product dashboard" mockup as cover art for a
 * project card — no real screenshots needed. Everything is derived
 * deterministically from the project id, so the same project always renders
 * the same layout, but every project looks visually distinct. The seed also
 * picks one of three content layouts (bar chart / area chart / data-table
 * skeleton) so cards don't all read as the same recolored dashboard.
 *
 * Usage: <app-project-art [seed]="project.id" [category]="project.category" />
 */
@Component({
  selector: 'app-project-art',
  standalone: true,
  templateUrl: './project-art.component.html',
  styleUrl: './project-art.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectArtComponent {
  private _seed = '';
  private _category: Project['category'] = 'Freelance';

  navItems: NavItem[] = [];
  stats: StatCard[] = [];
  variant: ArtVariant = 'bars';

  bars: ChartBar[] = [];
  sparkPath = '';

  linePath = '';
  areaPath = '';

  rows: TableRow[] = [];

  colorVar = 'var(--accent)';

  @Input({ required: true })
  set seed(value: string) {
    this._seed = value;
    this.regenerate();
  }
  get seed(): string {
    return this._seed;
  }

  @Input({ required: true })
  set category(value: Project['category']) {
    this._category = value;
    this.colorVar = categoryColorVar(value);
    this.regenerate();
  }
  get category(): Project['category'] {
    return this._category;
  }

  private regenerate(): void {
    if (!this._seed) return;
    const rng = rngFromSeed(this._seed + this._category);

    const activeNav = Math.floor(rng() * 3);
    this.navItems = Array.from({ length: 5 }, (_, i) => ({
      w: 9 + rng() * 9,
      active: i === activeNav,
    }));

    this.stats = Array.from({ length: 3 }, () => ({
      value: `${Math.floor(8 + rng() * 91)}${rng() > 0.5 ? '%' : ''}`,
      highlighted: false,
    }));
    this.stats[Math.floor(rng() * 3)].highlighted = true;

    const variants: ArtVariant[] = ['bars', 'wave', 'rows'];
    this.variant = variants[Math.floor(rng() * variants.length)];

    const chartX0 = 32;
    const chartX1 = 156;
    const chartBaseY = 94;
    const chartTopY = 52;

    this.bars = [];
    this.sparkPath = '';
    this.linePath = '';
    this.areaPath = '';
    this.rows = [];

    if (this.variant === 'bars') {
      const count = 7 + Math.floor(rng() * 3);
      const gap = 3;
      const barW = (chartX1 - chartX0 - gap * (count - 1)) / count;
      const highlightIndex = Math.floor(rng() * count);

      this.bars = Array.from({ length: count }, (_, i) => {
        const h = 10 + rng() * (chartBaseY - chartTopY - 6);
        return {
          x: chartX0 + i * (barW + gap),
          y: chartBaseY - h,
          w: barW,
          h,
          highlighted: i === highlightIndex,
        };
      });

      this.sparkPath = this.bars
        .map((b, i) => `${i === 0 ? 'M' : 'L'} ${(b.x + b.w / 2).toFixed(1)} ${(b.y - 3).toFixed(1)}`)
        .join(' ');
    } else if (this.variant === 'wave') {
      const pointCount = 6;
      const points = Array.from({ length: pointCount }, (_, i) => ({
        x: chartX0 + (i / (pointCount - 1)) * (chartX1 - chartX0),
        y: chartBaseY - (8 + rng() * (chartBaseY - chartTopY - 8)),
      }));

      this.linePath = points
        .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
        .join(' ');

      const last = points[points.length - 1];
      const first = points[0];
      this.areaPath = `${this.linePath} L ${last.x.toFixed(1)} ${chartBaseY} L ${first.x.toFixed(1)} ${chartBaseY} Z`;
    } else {
      const rowCount = 5 + Math.floor(rng() * 2);
      const rowGap = (chartBaseY - chartTopY) / rowCount;
      const highlightRow = Math.floor(rng() * rowCount);

      this.rows = Array.from({ length: rowCount }, (_, i) => ({
        y: chartTopY + i * rowGap + rowGap * 0.32,
        w: (chartX1 - chartX0) * (0.32 + rng() * 0.62),
        highlighted: i === highlightRow,
      }));
    }
  }
}
