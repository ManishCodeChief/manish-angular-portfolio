export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  /** URL-safe unique id, used for the /projects/:id route. */
  id: string;
  name: string;
  tagline: string;
  description: string;
  role: string;
  period: string;
  category: 'Enterprise' | 'Fintech' | 'Freelance';
  stack: string[];
  highlights: string[];
  links?: ProjectLink[];
  featured?: boolean;
  /** Set false to keep a project in data but hide it from the UI — e.g. drafts. */
  published?: boolean;
}
