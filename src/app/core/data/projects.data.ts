import { Project } from '../models/project.model';

/**
 * Single source of truth for the /projects grid and /projects/:id detail page.
 *
 * To add a new project later: append an object below with a unique `id`
 * (used in the route) and `published: true`. No other file needs to change —
 * the projects list, filters, and detail route all read from this array.
 */
export const PROJECTS: Project[] = [
  {
    id: 'payout-portal-migration',
    name: 'Payout Portal — Angular 13→19 Migration',
    tagline: 'Live framework upgrade for a production fintech payments platform.',
    description:
      'Leading the end-to-end migration of payout-portal-fe (Pay10) from Angular 13 to 19 — a production, regulated fintech surface handling merchant payouts. Scope spans build-tooling breakage, Ivy strict-mode compilation, and a 60+ package dependency realignment, executed with formal documentation for CTO and engineering leadership sign-off.',
    role: 'Senior Frontend Engineer — Migration Lead',
    period: 'Mar 2026 – Present',
    category: 'Fintech',
    stack: ['Angular 13→19', 'RxJS', 'NgRx', 'AG Grid', 'ng-select', 'Webpack 5', 'Dart Sass'],
    highlights: [
      'Resolved Webpack 5 & Dart Sass breaking changes — tilde (~) SCSS imports, @use/@import conflicts, color.adjust() migration.',
      'Fixed Ivy strict-mode errors via explicit NgModule imports across NgSelect, AG Grid, and NgBootstrap.',
      'Audited and pinned 60+ package versions to eliminate migration-induced build failures.',
      'Authored the execution plan, dependency change report, and full 13→19 roadmap for leadership.',
    ],
    featured: true,
    published: true,
  },
  {
    id: 'kyc-merchant-onboarding',
    name: 'KYC & Merchant Onboarding Suite',
    tagline: 'Compliance-critical document upload and bank verification workflows.',
    description:
      'A set of regulated onboarding flows for merchant KYC — document upload with strict FormData/AbstractControl typing, plus a stateful bank verification flow with Submit/Next control logic, and a refactored AG Grid merchant listing with export and pagination.',
    role: 'Senior Frontend Engineer',
    period: 'Mar 2026 – Present',
    category: 'Fintech',
    stack: ['Angular', 'Reactive Forms', 'AG Grid', 'RxJS'],
    highlights: [
      'Built and debugged the KYC document upload component, resolving FormData payload and typing issues.',
      'Engineered stateful Submit/Next form-control logic for bank verification.',
      'Refactored merchant listing with AG Grid — removed legacy vanilla JS, fixed column auto-sizing/reflow.',
    ],
    featured: true,
    published: true,
  },
  {
    id: 'omp-portal',
    name: 'OMP Portal',
    tagline: 'Enterprise order-management portal with multi-source search.',
    description:
      'An enterprise Order Management Portal supporting advanced search across three integrated source systems, dual-view order listings, and a milestone-based real-time notification system for the installation lifecycle. Led the frontend performance pass that cut processing latency by a quarter.',
    role: 'Software Engineer',
    period: 'Oct 2021 – Apr 2025',
    category: 'Enterprise',
    stack: ['Angular', 'RxJS', 'NgRx', 'Spring Boot', 'MySQL', 'Azure'],
    highlights: [
      'Built an advanced search module filtering by Order Number, Country, and Status across 3 source systems.',
      'Implemented dual-view (Basic/Advanced) order listing with dynamic status filtering across 5 order states.',
      'Engineered a milestone-based notification system for real-time installation-lifecycle alerts.',
      'Reduced processing latency by 25% and improved data accessibility by 40% through frontend optimization.',
    ],
    featured: true,
    published: true,
  },
  {
    id: 'school-erp',
    name: 'School ERP',
    tagline: 'Full-stack multi-role ERP — Admin, Teacher, and Student portals.',
    description:
      'A freelance full-stack build for a school client, architected around NgRx Effects-based reactive state: a multi-role School ERP with dedicated Admin, Teacher, and Student experiences, a normalized PostgreSQL schema, JWT-secured RBAC, and a fully containerized deployment. Owned scope, delivery and client hand-off end to end.',
    role: 'Freelance Frontend Engineer',
    period: 'Apr 2025 – Mar 2026',
    category: 'Freelance',
    stack: ['Angular 17', 'NgRx Effects', 'NestJS', 'PostgreSQL', 'Docker', 'JWT'],
    highlights: [
      'Migrated state management to NgRx Effects-based reactive architecture, cutting UI state bugs by 30%.',
      'Improved render performance ~40% via OnPush change detection and lazy-loaded feature modules.',
      'Reduced initial bundle size ~35% through lazy-loaded module architecture.',
      'Designed a normalized PostgreSQL schema across 8+ entities, wired to 10+ typed REST endpoints.',
      'Implemented RBAC with JWT-secured auth and route guards across three roles; containerized with Docker.',
    ],
    links: [{ label: 'Source', url: 'https://github.com/ManishCodeChief/school-erp' }],
    featured: true,
    published: true,
  },
  {
    id: 'number-on-demand-portal',
    name: 'Number On Demand Portal',
    tagline: 'Change-detection and architecture refactor for a high-traffic portal.',
    description:
      'A responsiveness-focused refactor of an enterprise portal module — reworking component architecture and change-detection strategy to remove jank on high-traffic screens, and tightening the frontend/backend contract to cut UI inconsistencies.',
    role: 'Software Engineer',
    period: 'Oct 2021 – Apr 2025',
    category: 'Enterprise',
    stack: ['Angular', 'NgRx', 'OnPush', 'REST APIs'],
    highlights: [
      'Improved UI responsiveness by 35% through optimized change detection and component architecture.',
      'Eliminated race conditions across 3 high-traffic modules with NgRx-based reactive state.',
      'Reduced UI inconsistencies ~45% by tightening frontend-backend API integration.',
    ],
    featured: false,
    published: true,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.published && p.featured);
