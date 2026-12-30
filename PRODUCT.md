# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: recruiters and hiring managers evaluating Deg for a developer job (full stack, junior-to-mid). They arrive from LinkedIn, GitHub or a job application, usually skim in under a minute, and need to answer three questions fast: what can this person build, is it real (live demos, code), and how do I contact them or get their CV.

Secondary audiences (freelance clients, other developers) are not a priority and should not shape decisions.

## Product Purpose
A personal portfolio that turns a recruiter's skim into a contact: show shipped projects first, prove them with live demos and public repositories, and make LinkedIn, email and CV one step away. Success is a recruiter opening at least one project and reaching a contact channel.

## Positioning
A full stack developer whose own projects share a retro-gaming sensibility (a Pokédex web app, a Nintendo fan site, a retro-themed music player for Android). That sensibility is the honest differentiator: it comes from the work itself, not from decoration.

## Operating Context
- Visitors come from links on LinkedIn (https://www.linkedin.com/in/deg018/) and GitHub (https://github.com/Deg028).
- Spanish-language site (`lang="es"`, `og:locale es_MX`).
- Deployed on Vercel at https://portafolio-deg.vercel.app from the `main` branch.
- Projects are added locally through a dev-only admin panel that writes `src/data/projects.json`, then committed and pushed. Any redesign must keep this workflow working.

## Capabilities and Constraints
- Astro static site, no client UI framework; small progressive-enhancement scripts. Content and links must work without JavaScript.
- Light and dark theme with user toggle and saved preference.
- Project catalog in `src/data/projects.json` (`name`, `description`, `category`, `tags`, `image`, `repository`, `demo`); skills with levels in `src/data/skills.js`.
- The catalog will grow beyond the current 3 projects; the projects layout must scale.
- Open decision: show the full real name in addition to "Deg". For now, use only "Deg".
- Open decision: a downloadable CV in PDF exists but has not been provided yet. Plan a slot for it; do not link a file that does not exist.

## Brand Commitments
- Name: "Deg".
- The retro/pixel spirit stays as a nod, reinterpreted, not a literal pixel-art theme. It must come from the projects' own world, not be pasted on.
- The hand-built pixel-art self-portrait (glasses, red shirt, at a desk) must remain in the site in some form.
- A result that feels corporate or template-like is a failure; personality must survive.
- The current UI was modeled on another developer's portfolio (PotatoSlop/portfolio). The redesign must not reproduce that layout; it is an anti-reference.

## Evidence on Hand
- 3 projects with screenshots in `public/projects/`:
  - Pokédex Web (React, Vite, PokeAPI): repo https://github.com/Deg028/Pokedex, demo https://pokedeg.netlify.app
  - Retro Beats (React Native, Expo, TypeScript; Android): repo https://github.com/Deg028/Retro-Beats-App, no live demo
  - Pixelendo (HTML, CSS, JavaScript): repo https://github.com/Deg028/Pixelendo-Web, demo https://pixelendo-deg.netlify.app
- Experience claim confirmed by the owner: 2+ years in web development.
- Skill levels in `src/data/skills.js` confirmed by the owner (e.g. JavaScript, Java, HTML+CSS, GitHub: advanced; React, Python, Bootstrap, Netlify: intermediate; TypeScript: basic).
- Contact: email (in `src/components/Footer.astro`), LinkedIn, GitHub.
- None of the following exist; do not fabricate: testimonials, employer names, metrics or user counts, case-study write-ups, CV file.

## Product Principles
1. The work leads. Projects are the first thing a recruiter sees and the easiest thing to open.
2. Every claim is provable. Each project links to a live demo or code; no unverifiable numbers or badges.
3. One step to contact. LinkedIn, email and (later) CV are reachable from anywhere on the page.
4. Personality from the work. The retro nod comes from what Deg builds, kept subtle enough to read as professional.
5. Built to grow. Adding a project is a data change, never a layout change.

## Accessibility & Inclusion
Target WCAG 2.2 AA: keyboard navigation, visible focus, sufficient contrast in both themes, honored `prefers-reduced-motion`, content visible without JavaScript.
