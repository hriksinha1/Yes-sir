# Project: Yes Sir landing page (React + TypeScript + Vite)

Source of truth for design lives in docs/design/*.md. Read the relevant section before changing UI.

## Stack and commands
- Read package.json for exact versions and scripts. Do not assume. Use the existing scripts for build, lint (oxlint) and typecheck.
- Styling is plain CSS with custom properties (src/styles/*). Do not convert to Tailwind utility classes. Do not remove Tailwind if it is imported.
- Single page, client-rendered today; build-time prerender is added in the SEO phase.

## Hard rules
1. Never invent copy, numbers, ratings, testimonials, awards, links or contact details. Use only text from docs/design/yes-sir-ui-architecture.md or the existing src/data files. Anything marked [VERIFY] stays behind a clearly named flag or TODO(verify) comment.
2. Use design tokens (CSS variables) for every colour, font, size and radius. No raw hex, px font sizes or font-family strings in component CSS.
3. TypeScript strict. No `any`, no non-null assertions on user data, no @ts-ignore.
4. Semantic HTML first: one h1, one h2 per section, labelled landmarks, real buttons and links.
5. No new runtime dependencies without asking. Dev dependencies allowed only for: sharp, qrcode, playwright, @axe-core/playwright.
6. Keep all copy in src/data/*.ts. Components receive data, they do not hold copy.
7. Every change must leave `typecheck`, `lint` and `build` passing. Run them before reporting done.
8. Respect prefers-reduced-motion. No autoplay carousels. No layout shift (explicit width/height or aspect-ratio on every image).
9. External links with target="_blank" carry rel="noopener noreferrer".
10. Mobile first at three breakpoints only: max-width 980, 820, 640. Do not add others.
11. Dark theme only. One gold primary button per viewport.

## Reporting
At the end of every task say: what changed (files), what you verified (commands and results), what you could not verify, and any decision you made that the spec did not cover.
