import { Project } from '../models/project.model';

/** Maps a project category to its accent CSS custom property. */
export function categoryColorVar(category: Project['category']): string {
  switch (category) {
    case 'Fintech':
      return 'var(--cat-fintech)';
    case 'Enterprise':
      return 'var(--cat-enterprise)';
    case 'Freelance':
      return 'var(--cat-personal)';
  }
}
