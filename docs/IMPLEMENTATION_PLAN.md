# Yes Sir UI Implementation Plan

## Phase 0 audit and baseline

This plan follows the supplied architecture, typography, colour, and Copilot implementation specifications. Their precedence rules are authoritative. No application source files have been changed in Phase 0.

### Stack and baseline

| Item | Current project |
|---|---|
| Runtime | Node.js 22.22.1; npm 9.2.0 |
| UI | React / React DOM 19.3.1; TypeScript 7.0.2 |
| Build/dev server | Vite 8.4.0; `@vitejs/plugin-react` 6.3.0 |
| Styling | Tailwind CSS 4.3.5 Vite plugin plus plain CSS |
| Lint | Oxlint 1.95.0 |
| Browser verification | Playwright 1.65.1 (added as a dev dependency for Phase 1 screenshots and interaction checks) |
| Scripts | `dev`: `vite`; `build`: `tsc -b && vite build`; `lint`: `oxlint .`; `preview`: `vite preview` |
| Typecheck | There is no `typecheck` package script. The project baseline command is `npm exec -- tsc -b --pretty false` (passed). Do not claim a `typecheck` script exists; use this command or add a clearly named script in a later phase if the phase requires it. |
| Tests | No test script or existing test suite was found. |

Baseline checks on the unmodified application:

- `npm exec -- tsc -b --pretty false` — passed.
- `npm run lint` — passed.
- `npm run build` — passed; Vite transformed 16 modules. Output: CSS 30.71 kB (7.29 kB gzip), JS 249.03 kB (76.64 kB gzip).

## Phase 1 refactor and verification

The page was split into data, shared components, and section components while preserving the original section order, copy, responsive behavior, and interactions. CSS was moved into ordered files without changing declarations or their order; only blank separators at file boundaries were normalized. The unused Vite `src/App.css` was removed.

Playwright screenshots are saved in `docs/screenshots/phase-1/{before,after}/`. The measured document heights before and after are identical at each captured viewport:

| Viewport | Before height | After height | Pixel diff |
|---|---:|---:|---:|
| 1440 × 900 | 9417 px | 9417 px | 0 pixels |
| 768 × 1024 | 8917 px | 8917 px | 0 pixels |
| 390 × 844 | 10665 px | 10665 px | 0 pixels |

The connected VS Code browser was also checked after the refactor at 1440 × 900, 768 × 900, and 390 × 844; its document heights were 9390 / 8890 / 10757 px, matching the phase prompt's reference values. The saved headless Playwright screenshots report different heights because that local browser uses different viewport/layout geometry. The before/after screenshots use identical local settings and are pixel-identical; no CSS declaration or visible UI behavior was changed to force the reference heights.

Final Phase 1 checks:

- `npm run build` — passed (`tsc -b` and Vite production build).
- `npm run lint` — passed.
- Playwright interaction smoke checks — passed for the mobile menu, review/service carousel navigation, FAQ toggle, location error feedback, and overflow at 1440 / 768 / 390px. No browser errors.

### Existing styling and Tailwind

`src/index.css` imports Tailwind and `vite.config.ts` registers its Vite plugin. No Tailwind utility classes are used in the application markup. Keep the import and plugin as instructed; implement the redesign with the specified plain CSS and custom properties, not utility classes.

### Existing colour migration

The following inventory includes every unique colour literal in `src/index.css`. The semantic destination depends on use; preserve the specified token values, not the old colours.

| Existing literal(s) | Replacement |
|---|---|
| `#050505` | `--bg-canvas` (`--ink-0`, `#000000`) |
| `#070707`, `#080808`, `#090807`, `#090909`, `#0a0a0a`, `#0c0c0c`, `#101010`, `#111`, `#11100d`, `#121212` | `--bg-band` / `--bg-card` (`--ink-950`, `#09090B`) or `--bg-card-raised` / `--bg-control`, according to the element's role |
| `#14100a`, `#151515` | `--text-on-brand` / `--text-on-inverse` where used on light or gold fills; otherwise the matching semantic ink token |
| `#171411` | `--bg-card-raised` or `--bg-control`, according to use |
| `#5a4a24` | `--ink-700` for the scrollbar accent; do not retain an un-tokenized brown |
| `#67d391` | Preserve only where it is part of the official Google Play mark; do not use as a site status/brand colour. The design system's generic success token is `--status-success`. |
| `#95938f`, `#bbb9b5` | `--text-muted` / `--text-tertiary`, with readable contrast and context-specific semantic use |
| `#efaa0c` | `--color-primary-600` for pressed state |
| `#f8f7f4`, `#fff` | `--text-primary` / `--bg-inverse` (`#FFFFFF`), as appropriate |
| `#ffb916` | `--color-primary` / `--color-primary-500` (`#F9BA17`) |
| `#ffd15d` | `--color-primary-400` for hover/highlight |
| `#ffda7c` | `--color-primary-300` for a lighter brand highlight |
| `rgba(0, 0, 0, 0)`, `rgba(0, 0, 0, 0.1)`, `0.12`, `0.15`, `0.16`, `0.18`, `0.25`, `0.28`, `0.3`, `0.4`, `0.42`, `0.5`, `0.52`, `0.62`, `0.64`, `0.66`, `0.74`, `0.76`, `0.77`, `0.78`, `0.84` (all `rgba(0, 0, 0, …)`) | Transparent stays transparent. Black overlays become the named `--g-scrim-hero`, `--g-scrim-photo`, or `--g-card` gradients; do not preserve one-off scrim literals in section CSS. |
| `rgba(255, 185, 22, 0.08)`, `0.1`, `0.11` (same RGB) | `--bg-brand-tint` or `--bg-brand-tint-strong` |
| `rgba(255, 185, 22, 0.4)`, `0.45`, `0.48` (same RGB) | `--border-brand` or `--border-brand-strong`; visually check states against the canonical `#F9BA17` |
| `rgba(255, 255, 255, 0.14)`, `0.3`, `0.32`, `0.38`, `0.42`, `0.5`, `0.52` (same RGB) | `--border-faint`, `--border-default`, `--border-strong`, `--border-emphasis`, or `--border-control`, according to control/state |
| `rgba(255, 255, 255, 0.82)`, `0.86`, `0.88` (same RGB) | `--text-secondary` (`0.80`) or `--text-primary`, according to role |

**Colour review flags:** Several old alpha values have no exact 1:1 token (including the old black and white scrims). Select the nearest semantic token/gradient, then visually verify against Colour §14.1; do not add new arbitrary values to preserve the old appearance. The Google Play mark is the only identified non-brand colour exception.

### Existing font-size migration

Every unique `font-size` declaration in `src/index.css` is listed below. Use the Typography §11.3 scale and utility roles; map by element purpose, and keep the review quote exception in the supplied decision D8.

| Existing value | Replacement token / handling |
|---|---|
| `9px`, `10px`, `11px` | Raise to at least `--fs-caption` (12px equivalent); use `--fs-body-sm` (14px equivalent) when the text is a link or body label. |
| `12px` | `--fs-caption` / `--fs-caption-strong` |
| `13px` | `--fs-body-sm` (14px equivalent), or caption token only when the content is genuinely ancillary |
| `14px` | `--fs-body-sm`, `--fs-nav`, `--fs-button-sm`, or `--fs-footer-title`, by role |
| `15px`, `16px` | `--fs-body-ui` / `--fs-lead` (1rem base; lead may use 1.125rem at desktop) |
| `20px` | `--fs-title-5` |
| `22px` | `--fs-title-4` |
| `24px` | `--fs-title-3` (26px equivalent) |
| `76px` | `--fs-display-2` (52/64/80px responsive scale) |
| `1.2rem` | `--fs-review` for the review quote at mobile per D8; otherwise the matching body/title token |
| `1.5rem` | `--fs-title-2` / `--fs-review` based on element role |
| `clamp(15px, 1.6vw, 18px)` | `--fs-lead` |
| `clamp(1.25rem, 2.2vw, 1.8rem)` | `--fs-review` (D8 retains the large Poppins review treatment) |
| `clamp(2.2rem, 4.5vw, 3.75rem)`, `clamp(2.15rem, 10vw, 3.2rem)` | `--fs-title-1`, using the architecture's mobile-first breakpoints and the typography scale |
| `clamp(2.6rem, 6vw, 5rem)`, `clamp(2.7rem, 5vw, 4.25rem)`, `clamp(3.4rem, 6vw, 5.4rem)` | `--fs-display-2` / `--fs-title-1`, by heading/stat role |
| `clamp(3.15rem, 10vw, 5rem)`, `clamp(3.2rem, 8.7vw, 6rem)`, `clamp(3rem, 13vw, 4.5rem)` | `--fs-display-1` for the hero; use `--fs-display-2` for non-hero stat values |

**Typography review flags:** The current pixel values are old-build measurements, not target values. Section and control roles must be confirmed during extraction. The architecture's breakpoints (980/820/640) supersede Typography's suggested 768/1024 media queries; use fluid tokens to avoid adding breakpoints. Decision D8 supersedes the general large-type display-family rule for review sentences: Poppins 500, about 28.8px desktop and 1.2rem at ≤640px.

### Planned file creation and order

Follow Architecture §12; keep the existing React/Vite project and evolve its single-page composition.

1. **Project guidance/specs (Phase 0):** `docs/design/yes-sir-ui-architecture.md`, `docs/design/yes-sir-typography-system.md`, `docs/design/yes-sir-color-system.md`, `.github/copilot-instructions.md`, and this plan.
2. **Data and copy (Phase 1):** `src/data/site.ts`, `content.ts`, `cities.ts`, `reviews.ts`, `services.ts`, `faqs.ts`, `recognition.ts`, and `claims.ts`. Add `problems.ts` when Phase 3 introduces that section.
3. **Shared components (Phase 1):** `src/components/Icon.tsx`, `Button.tsx`, `StoreLinks.tsx`, `SectionHeading.tsx`, and the shared `useCarousel` hook in `Carousel.tsx`.
4. **Existing page sections (Phase 1):** `SiteHeader.tsx`, `01-Hero.tsx`, `02-SocialProof/{Recognition,Trust,Reviews,index}.tsx`, `04-Solution/{Services,PricingCoverage,index}.tsx`, `05-HowItWorks.tsx`, `Benefits.tsx`, `WhatsAppSection.tsx`, `SeoSection.tsx`, `06-Faq.tsx`, `ContactStrip.tsx`, and `08-SiteFooter.tsx`. New `03-Problem.tsx`, `04-Solution/Pillars.tsx`, and `07-FinalCta.tsx` are deferred to Phase 3.
5. **Styles (Phase 1–2):** `src/styles/tokens.css`, `src/styles/base.css`, and section styles under `src/styles/sections/`. Phase 1 also updates `src/main.tsx`/`src/App.tsx` imports and composition, and removes the unused Vite starter `src/App.css`.
6. **Phase 1 evidence:** full-page screenshots at 1440 / 768 / 390 CSS pixels before and after are kept under `docs/screenshots/phase-1/`.
7. **Later phase deliverables:** add only the scripts, generated/optimized assets, tests, and SEO/prerender files explicitly required by the corresponding architecture phase. No runtime dependency additions without approval; the permitted dev dependencies are listed in `.github/copilot-instructions.md`.

### Risks and specification conflicts

- The package has no `typecheck` or `test` script, despite the prompt naming `typecheck`; baseline type validation is `npm exec -- tsc -b --pretty false`. Align the documented command or add a script in a later implementation phase rather than reporting a nonexistent script.
- The architecture was authored against a different code snapshot and notes that the repository lacked `public/`; this project already contains the working homepage and local image/font assets. Use the present code/assets as the incumbent truth for Phase 1's no-visual-change refactor.
- The existing page is client-rendered. Architecture §12.1 identifies crawler rendering as an SEO risk and calls for build-time prerender; handle only in the designated SEO phase.
- Several current text sizes are below the architecture's 12px minimum; increase them during token migration and recheck layout/section-height budgets.
- The supplied decision D8 explicitly amends Typography's general rule for large running text. Update the typography document's relevant rule when implementing D8, not during the audit.
- Old translucent overlays do not all have exact equivalents in the semantic token set. Prefer the named canonical scrim gradients and compare the rendered result rather than proliferating tokens.
- Claims, counts, review content, and Instagram verification are business-sensitive. Keep uncertain claims explicitly marked `TODO(verify)`, default Instagram to unverified, and do not invent facts or URLs.
- The specification asks for one gold primary button per viewport while D2 asks for a gold header booking button and the hero also has a primary booking action. Treat these as repeated instances of the same primary action if both are visible; preserve a single action hierarchy and avoid adding any other gold primary CTA in that viewport.
- No baseline browser test suite exists. Browser/accessibility checks and any permitted dev-only tooling should be added only when their implementation phase requires them.

## Phase 3 narrative and conversion update

The homepage now follows the implemented order: Hero → Social proof → Problem → Value pillars → Services → Pricing/Coverage → How it works → FAQ → Final CTA/support. The update adds the problem framing, four value pillars, hero proof chips, city selection that highlights the matching pricing and coverage, collapsed supporting SEO copy, a consolidated closing CTA/support area, and a touch-only sticky mobile booking bar. The mobile bar uses a safe-area-aware bottom rail and scroll clearance so it does not expose partially covered copy. The approved closing headline is “Your next hour is yours.” The city selector does not request geolocation.

Recognition uses only the Business Standard and ANI media assets whose source links match the published descriptions. Four other official-site award images were excluded because their imagery did not match their labels. The Figma reference previously available for inspection was a Zomato design, not a Yes Sir page; the original Figma file was not modified and was not treated as a visual source for this Yes Sir-specific phase.

### Phase 3 verification

- Full-page screenshots were captured at 1440 × 900, 768 × 1024, and 390 × 844; a separate mobile sticky-booking capture is in `docs/screenshots/phase-3/`.
- Playwright checks from 320 to 1920 CSS pixels found no horizontal overflow or browser errors; page images loaded. City selection updates the selected rate/city and announcement, FAQ toggles work, and the mobile sticky bar appears after the hero and hides at the booking CTA. Touch/mobile hides the QR.
- The local QR asset was decoded offline to `https://wa.me/919147212865?text=Hi`; `src/data/site.ts` now uses that exact URL.
- `npm run build`, `npm run lint`, `git diff --check`, and the Impeccable detector passed. Production deployment and a dedicated automated test suite remain outside this phase.

### Items requiring business confirmation

- The current source contact number remains `+91 924 024 1690`; the official site showed `+91 760 307 0744` during the audit. It was intentionally not changed without confirmation.
- Only the Business Standard and ANI recognition items are currently included; confirm the other award image/label pairings before restoring them.
