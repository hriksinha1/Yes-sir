# Yes Sir

A React and TypeScript landing page for Yes Sir, built with Vite.

## Scripts

- `npm run dev` starts the local development server.
- `npm run typecheck` runs the TypeScript project build check.
- `npm run lint` runs Oxlint.
- `npm run build` runs type checking and creates the production build.
- `npm run preview` serves the production build locally.
- `npm run test` runs the Playwright suite (behaviour, links, overflow, axe accessibility).
- `npm run shots` captures screenshots at eight viewports (needs `npm run preview` running).
- `npm run images` rebuilds `public/images/` from `assets/images-source/`.

## Structure

- `src/data/` contains page copy, links, cities, services, FAQs, reviews, and recognition data.
- `src/components/` contains shared React components.
- `src/sections/` contains the numbered page sections and their supporting components.
- `src/styles/tokens.css` defines the design tokens.
- `src/styles/base.css` and `src/styles/sections/` contain base and section styling.
- `public/images/` contains the page's public image assets.
- `docs/design/` contains the detailed architecture, typography, and colour specifications.

Keep copy and business facts in data files. UI components should consume existing data and semantic design tokens rather than introducing new literals.
