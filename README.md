# Manish Yadav — Portfolio

An Angular 19 (standalone components + signals) portfolio built from your resume, with a
motion-first design system: GSAP-driven entrances, a magnetic-button directive, scroll-reveal
transitions, and native View Transitions on route change.

## Run it

```bash
npm install
npm start        # ng serve -o — opens http://localhost:4200
npm run build    # production build → dist/manish-angular-portfolio
```

Requires Node 18.19+ (Node 20/22 recommended) and Angular CLI 19.

## Structure

```
src/app/
  core/
    data/            # profile, skills, experience, projects — edit these, not the components
    models/          # Project, Experience, SkillGroup interfaces
  layout/            # navbar, footer
  shared/            # RevealDirective (scroll-in animation), MagneticDirective (hover pull)
  features/home/     # hero, about, skills, experience, featured-projects, contact
  pages/
    home/            # composes the features above onto "/"
    projects/        # "/projects" — filterable grid of everything in projects.data.ts
    project-detail/  # "/projects/:id" — reads one project by id
    not-found/        # wildcard route
```

## Adding your next project

This is step one of a growing archive — the whole point of `projects.data.ts` is that you
shouldn't need to touch a component to add a project. Open
`src/app/core/data/projects.data.ts` and append an object:

```ts
{
  id: 'my-new-project',       // becomes the /projects/my-new-project URL
  name: 'Project Name',
  tagline: 'One-line hook.',
  description: 'A paragraph for the detail page.',
  role: 'Your role',
  period: '2026',
  category: 'Personal',       // 'Enterprise' | 'Fintech' | 'Personal'
  stack: ['Angular 19', '...'],
  highlights: ['Bullet one.', 'Bullet two.'],
  links: [{ label: 'Source', url: 'https://github.com/...' }], // optional
  featured: true,              // shows on the homepage grid
  published: true,
}
```

It will automatically appear on `/projects`, in the homepage "Selected work" section (if
`featured: true`), and get its own detail page at `/projects/:id` — no routing or component
changes required.

## Before you deploy

- `src/app/core/data/profile.data.ts` has placeholder LinkedIn/GitHub URLs
  (`linkedin.com/in/manish-yadav`, `github.com/manish-yadav`) — swap in your real profile links.
- The contact form composes a `mailto:` link (no backend yet). If you want it to actually submit
  somewhere, wire `ContactComponent.onSubmit()` to an API or a form service (Formspree, EmailJS,
  etc.).
- Font loading uses Google Fonts (Space Grotesk / Inter / JetBrains Mono) via `index.html`;
  font-inlining is disabled in `angular.json` (`optimization.fonts: false`) so the production
  build doesn't depend on network access at build time.

## Motion design notes

- `RevealDirective` (`shared/reveal.directive.ts`) is a dependency-free `IntersectionObserver`
  that adds `.is-visible` the first time an element enters the viewport; the actual transition
  lives in `styles.scss` under `[data-reveal]` so every section animates consistently.
- `MagneticDirective` uses GSAP to ease CTA buttons toward the cursor on hover.
- The hero uses a GSAP timeline for its entrance and a rotating role line (RxJS-free, plain
  `setInterval` + GSAP crossfade).
- Route changes use Angular Router's `withViewTransitions()`, which taps the browser's native
  View Transitions API where supported.
