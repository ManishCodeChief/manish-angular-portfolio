import { Experience } from '../models/experience.model';

export const EXPERIENCE: Experience[] = [
  {
    company: 'TalentCafe Solutions — client engagement: Pay10 (Fintech / Payments)',
    role: 'Senior Frontend Engineer',
    period: 'Mar 2026 – Present',
    stack: ['Angular 13→19', 'RxJS', 'NgRx', 'AG Grid', 'ng-select', 'SCSS/Sass', 'Webpack 5'],
    current: true,
    bullets: [
      'Leading a live Angular 13 → 19 framework upgrade for payout-portal-fe, a production fintech/payments portal, owning technical execution and progress reporting to CTO and engineering leadership.',
      'Diagnosed and resolved Webpack 5 and Dart Sass breaking changes — tilde (~) SCSS import removal, illegal @use/@import mixing, and color.adjust() API migration — restoring a stable build pipeline.',
      'Resolved Angular Ivy strict-mode compilation errors via explicit NgModule imports (NgSelectModule, AgGridModule, NgbModule, ReactiveFormsModule, CommonModule), unblocking the version migration.',
      'Audited and pinned ESLint and peer-dependency versions across 60+ packages, eliminating build failures introduced by the framework upgrade.',
      'Built and debugged a KYC document upload component, resolving FormData payload and AbstractControl typing issues for compliance-critical merchant onboarding.',
      'Engineered a bank verification workflow with stateful Submit/Next form-control logic, improving usability of a regulated financial verification flow.',
      'Refactored a merchant listing module using AG Grid — removing legacy vanilla JS patterns and fixing column auto-sizing/reflow — alongside merchant export and pagination logic.',
      'Authored formal upgrade documentation (execution plan, dependency change report, full 13→19 roadmap) to align CTO and leadership on migration strategy.',
    ],
  },
  {
    company: 'Independent — Freelance Consulting',
    role: 'Freelance Frontend Consultant (Angular)',
    period: 'Apr 2025 – Mar 2026',
    stack: ['Angular 17', 'NgRx Effects', 'RxJS', 'NestJS', 'PostgreSQL', 'Docker', 'JWT'],
    bullets: [
      'Delivered a multi-role School ERP (Admin, Teacher, Student) end to end for a school client — scope, estimation, build and hand-off owned solo.',
      'Architected NgRx Effects-based reactive state, cutting UI state bugs by ~30%, with OnPush change detection and lazy-loaded feature modules improving render performance ~40%.',
      'Reduced initial bundle size ~35% through a lazy-loaded module architecture.',
      'Designed a normalized PostgreSQL schema across 8+ entities wired to 10+ typed REST endpoints, with JWT-secured RBAC and route guards across three roles; containerized with Docker.',
    ],
  },
  {
    company: 'Saksoft Ltd',
    role: 'Software Engineer',
    period: 'Oct 2021 – Apr 2025',
    stack: ['Angular', 'RxJS', 'NgRx', 'Spring Boot', 'MySQL', 'Azure'],
    bullets: [
      'Led frontend performance optimization for enterprise OMP Portal, reducing processing latency by 25% and improving data accessibility by 40%.',
      'Designed modular Angular component architecture, reducing codebase complexity by ~30% and new-developer onboarding time by ~50%.',
      'Implemented NgRx-based reactive state management, eliminating race conditions across 3 high-traffic portal modules.',
      'Refactored Number On Demand Portal, improving UI responsiveness by 35% through optimized change detection and component architecture.',
      'Optimized frontend-backend API integration with backend teams, reducing UI inconsistencies by ~45%.',
    ],
  },
  {
    company: 'AdUniverse360',
    role: 'Front End Developer',
    period: 'Aug 2020 – Oct 2021',
    stack: ['Angular', 'HTML5', 'CSS3', 'JavaScript'],
    bullets: [
      'Developed responsive Angular web applications for clients across retail, hospitality, and services sectors.',
      'Improved cross-browser compatibility and mobile responsiveness across 4+ client projects, reducing reported UI defects by ~25%.',
      'Built a reusable Angular component library adopted across 5+ client projects, cutting development time by ~20%.',
      'Collaborated with SEO and design teams on optimized campaign landing pages, contributing to a 19% CTR improvement.',
    ],
  },
  {
    company: 'Code Brew Labs',
    role: 'Front End Developer Intern',
    period: 'Jan 2020 – Jul 2020',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    bullets: [
      'Built mobile-first UI prototypes using HTML5, CSS3, and JavaScript supporting design-to-development handoff.',
      'Assisted in wireframing and UI design assets, improving design consistency across 3+ client projects.',
    ],
  },
];

export const EDUCATION = {
  degree: 'B.Tech — Computer Science',
  school: 'J.C. Bose University of Science and Technology',
  period: '2016 – 2020',
};
