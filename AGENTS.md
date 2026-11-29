# Yes Sir Agent Guide

## Commands

- `npm run dev` starts Vite.
- `npm run typecheck` runs `tsc -b --pretty false`.
- `npm run lint` runs Oxlint on project source and test configuration.
- `npm run build` runs TypeScript, the Vite client and SSR builds, then `scripts/prerender.mjs`, which writes the rendered page into `dist/index.html`.
- `npm run test` runs Playwright projects.
- `npm run test:update` updates Playwright snapshots.
- `npm run shots` captures fold and full-page screenshots at the eight target viewports into `docs/screenshots/redesign/` (run against `npm run preview`).
- `npm run images` rebuilds the responsive WebP files in `public/images/` from `assets/images-source/` (needs Python and Pillow).
- `npm run preview` serves the production build.

## Folder map

- `src/data/`: copy and business facts.
- `src/components/`: shared React components. `BookingLink` is the only "Book a Massage".
- `src/components/ui/`: shadcn/ui primitives (Sheet, Tabs, Accordion) adapted to plain CSS. They keep Radix behaviour; never paste Tailwind classes back in.
- `src/sections/`: page sections.
- `src/styles/tokens.css`: shared design tokens and font declarations.
- `src/styles/base.css`: global base styles.
- `src/styles/sections/`: section and responsive CSS.
- `assets/images-source/`: original photographs and marks. Never served; edit these, then run `npm run images`.
- `public/images/`: generated responsive images, icons and the share image. Do not edit by hand.
- `src/data/images.ts`: the photograph registry (widths, alt text, focal point).
- `docs/design/`: authoritative UI, typography and colour specifications, plus `art-direction.md` (visual decisions and the asset inventory).
- `docs/reviews/redesign-audit.md`: the latest audit, waivers and verification results.
- `docs/screenshots/redesign/`: current screenshots at the eight target viewports.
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
- Motion (the `motion` package, approved 29 Nov 2026) runs the scroll effects from one module,
  `src/motion/page-motion.ts`, loaded as its own chunk after hydration. Add an effect with a data
  attribute (`data-reveal`, `data-reveal="group|slide|develop|rule"`, `data-parallax`, `data-count`),
  never with a new script. The prerendered HTML must stay the finished state: only elements below
  the fold are hidden, and only from JavaScript. Animate transform, opacity or clip-path only.
  Hover, press and toggle states stay in CSS. Never put `data-parallax` on the hero's or closing
  section's photograph frame: the face/hands test measures them at rest.
- The Motion AI Kit is installed for Claude Code at the workspace root (`.claude/skills/motion`,
  `.claude/agents/motion-reviewer.md`, and the `motion` MCP server in `.mcp.json`).
- Gold fill is for "Book a Massage" only, one per viewport; use `<BookingLink watched />` for any new inline booking CTA so the header and sticky bar step aside.
- Icons come from `lucide-react` (named imports). Never draw a brand logo; store badges are the official artwork in `assets/images-source/`.
- Contact details: take them from the live support record, never from yes-sir.in's server HTML (it carries a pre-load fallback number). See docs/OPEN_QUESTIONS.md.
- The shadcn MCP server is configured in the parent folder's `.mcp.json`; approve it once in an interactive `claude` session.
- One button height (`--control-md`); spacing from `--space-*`; photographs through the `Photo` component with an honest `sizes` (frames that crop with `object-fit: cover` need the cropped width).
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

Run `npm run typecheck`, `npm run lint`, `npm run build`, and `npx playwright test --project chromium --project chromium-mobile` (WebKit needs system libraries that may be missing locally). Report command output, unverified items and business decisions requiring confirmation.
