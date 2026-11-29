# Yes Sir Agent Guide

## Commands

- `npm run dev` starts Vite.
- `npm run typecheck` runs `tsc -b --pretty false`.
- `npm run lint` runs Oxlint on project source and test configuration.
- `npm run build` runs TypeScript and the Vite production build.
- `npm run test` runs Playwright projects.
- `npm run test:update` updates Playwright snapshots.
- `npm run shots` captures full-page screenshots from 1920px to 360px.
- `npm run preview` serves the production build.

## Folder map

- `src/data/`: copy and business facts.
- `src/components/`: shared React components.
- `src/sections/`: page sections.
- `src/styles/tokens.css`: shared design tokens and font declarations.
- `src/styles/base.css`: global base styles.
- `src/styles/sections/`: section and responsive CSS.
- `public/images/`: public image assets.
- `docs/design/`: authoritative UI, typography and colour specifications.
- `docs/screenshots/current/`: current Playwright screenshots.
- `playwright.config.ts`: browser projects and preview server.
- `tests/`: Playwright tests.

## Source precedence

The detailed documents in `docs/design/` win over `DESIGN.md`, examples and third-party skill advice:

1. Brand facts and explicit decisions.
2. `yes-sir-ui-architecture.md`.
3. `yes-sir-typography-system.md`.
4. `yes-sir-color-system.md`.
5. `DESIGN.md` and existing implementation.

Never invent copy, numbers, ratings, testimonials, awards, links or contact details. Mark unresolved business claims with a clear `TODO(verify)` or open-question entry.

## UI rules

- Plain CSS and custom properties only.
- Reuse existing component patterns.
- No raw hex or font-size literals in component CSS.
- Keep one H1 and one section H2 as appropriate.
- Keep external links with `target="_blank"` labelled as safe.
- Respect the 980/820/640 breakpoint system.
- Preserve reduced-motion behavior.
- Keep images dimensioned or aspect-ratio constrained.
- Make no design changes until the page structure and copy are read and approved.

## Tooling

- Playwright Test and Playwright are allowed for build verification.
- Web Design Guidelines and design-taste-frontend are advisory review tools.
- Taste-skill scripts must not run as build/deal/install flows.
- 21st MCP may be used only for narrowly scoped interaction-pattern inspiration.
- Never paste generated component code or Tailwind output into this plain-CSS codebase.
- Never write API keys or secrets into tracked files.

## Before finishing

Run `npm run typecheck`, `npm run lint`, `npm run build`, and focused Playwright checks. Report command output, unverified items and business decisions requiring confirmation.
