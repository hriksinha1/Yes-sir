# Yes Sir DESIGN.md

## 1. Visual theme and atmosphere

Yes Sir is a discreet, premium, app-first booking page for male-to-male massage at home. The visual world is dark, quiet and direct: near-black canvases, restrained warm gold, strong headline type and Poppins for readable Indian-English body copy.

The page follows a persuasion sequence, not a collection of decorative cards:

`Hero -> Social proof -> Problem -> Solution/value -> How it works -> FAQ -> CTA -> Footer`

Photography is real and service-specific. Text must never sit across a face or therapist's hands. Gold is an action and emphasis colour, not wallpaper.

Visual decisions: [art direction](docs/design/art-direction.md). Detailed authority: [UI architecture](/home/hrik-sinha/Desktop/Yes-SIr/Yes-sir/docs/design/yes-sir-ui-architecture.md).

## 2. Colour palette and roles

Use only semantic tokens in `src/styles/tokens.css`. Raw brand and neutral values are declared there and in the [colour system](/home/hrik-sinha/Desktop/Yes-SIr/Yes-sir/docs/design/yes-sir-color-system.md).

| Role | Token | Purpose |
|---|---|---|
| Page canvas | `--bg-canvas` | Main page and full-bleed photography base |
| Section band | `--bg-band` | Alternating dark section background |
| Cards | `--bg-card` | FAQ rows, cards and city tiles |
| Raised surfaces | `--bg-card-raised` | Hovered or elevated cards |
| Glass panel | `--bg-glass` | Floating panels over controlled photography |
| Brand action | `--bg-brand` | Primary booking buttons and selected active fill |
| Brand tint | `--bg-brand-tint` | Subtle yellow icon wells and tags |
| Strong brand tint | `--bg-brand-tint-strong` | Limited emphasis surfaces |
| Primary text | `--text-primary` | Headings and key labels |
| Secondary text | `--text-secondary` | Running body copy |
| Tertiary text | `--text-tertiary` | Supporting copy |
| Muted text | `--text-muted` | Metadata and captions |
| Subtle text | `--text-subtle` | Fine print only |
| Brand text | `--text-brand` | Gold emphasis, links and prices |
| Text on gold | `--text-on-brand` | Black text inside gold fills |

Colour rules:

- Brand gold is `--color-primary: #F9BA17`.
- Keep the one-chromatic-hue dark palette; do not introduce blue, red or green brand colours.
- Use gold for action and sparse emphasis. Limit gold heading accents to the approved moments.
- Do not use white text on gold.
- Use `--border-*` for hairlines and controls, never white or gold borders as decoration.
- Status tokens exist for success, danger, info and warning states.

## 3. Typography rules

Fonts and detailed metrics come from the [typography system](/home/hrik-sinha/Desktop/Yes-SIr/Yes-sir/docs/design/yes-sir-typography-system.md).

- Display face: `--font-display`, League Spartan with fallback.
- Body and utility face: `--font-body`, Poppins with fallback.
- League Spartan is for display text, headings, prices, stats, buttons and uppercase labels.
- Poppins is for navigation, body copy, FAQs, reviews, descriptions and mixed-case UI text.
- Use existing `--fs-*` and `--fw-*` tokens only.
- Use `text-wrap: balance` on display headings and `text-wrap: pretty` for running copy.
- Minimum readable text is `--fs-caption` 12px; store-badge artwork is the only exception.
- Desktop running text is at least 16px. Mobile running text is at least 16px.
- Set explicit line heights and avoid 9px, 10px or 11px copied from the live site.

## 4. Component styling

- Primary action: gold fill, dark text, a 12px rounded rectangle (`--radius-button`), `--control-md` (52px) high everywhere; reserved for "Book a Massage" (the `BookingLink` component) and never two in one viewport.
- Secondary action: transparent outline rectangle with `--border-control`; turns gold-outlined on hover.
- One shape language: buttons, controls, cards (`.panel`) and photograph frames all use 12px corners.
- The header's "Book a Massage" is an outline pill while another `[data-primary-cta]` is on screen and gold otherwise.
- One card style, `.panel`: `--bg-band`, `--border-default`, 12px corners. Used for the worry cards, rate cards and steps; never nested.
- Photographs use `.frame` + `Photo`, `--radius-photo`, one grade (`--photo-filter`). They are framed in the grid, never full-bleed behind text.
- FAQ rows: border-separated, no nested card treatment.
- City selector: native `<select>` with a visible label. Services: shadcn Tabs (Radix), every panel prerendered. FAQ: shadcn Accordion (Radix), every answer prerendered.
- Mobile navigation: shadcn Sheet (Radix Dialog): modal, focus-trapped, scroll-locked; Escape and every link close it and focus returns to the toggle.
- Icons: `lucide-react` named imports, decorative ones `aria-hidden`. Store badges are Apple's and Google's official artwork; social links are names in type, never drawn logos.
- Sticky mobile booking: one fixed primary action; hide it while the hero or final booking section is visible.
- Buttons use the existing component classes in `src/components/Button.tsx`.

No new component library, icon library or animation dependency may be added without approval. Approved: `lucide-react`, `radix-ui` (shadcn sources) and `motion` (scroll motion, see `src/motion/`).

## 5. Layout principles

- Content container: `--content: 1240px`.
- Desktop gutters are 24px per side; compact gutters are 18px at 820px and 16px at 640px.
- Breakpoints: `980px`, `820px`, `640px`, and no additional ones.
- Section padding follows existing `--section-*` / `.section` patterns.
- Keep the 8-part page order in `src/App.tsx`.
- Use varied but restrained layouts: full-bleed hero, proof columns, ruled pillar strip, service editorial, pricing ledger, FAQ split and consolidated CTA.
- No two adjacent sections should repeat the same centred-heading-plus-grid archetype.
- The hero is left-aligned at desktop and stacked with the visible face at mobile.
- Never place copy across a face or therapist's hands.
- Preserve the existing header, section anchors and single-page architecture.

## 6. Depth and elevation

- Use luminance and hairline borders before shadows.
- Photographs use `--g-scrim-*` overlays only as needed for readability.
- Gold glow is limited to purposeful raised or selected states.
- Do not use hard offset shadows, glass decoration or decorative gradient text.
- Card depth should be subtle: `--bg-card` or `--bg-card-raised` plus `--border-*`.
- Text on photographs must retain sufficient contrast at every breakpoint.

## 7. Do's and don'ts

Do:

- Preserve brand facts, copy and claims in `src/data/*.ts`.
- Keep gold accent on at most four headings: the hero line plus three deliberate moments.
- Keep all other H2 elements white.
- Use concrete nouns and short, direct Indian-English copy.
- Use one reassurance line of plain words rather than chip clutter.
- Check 320, 390, 640, 768, 820, 980, 1024, 1440 and 1920 px layouts.
- Inspect text, image, focus and sticky-bar overlap.
- Use real assets from `public/images/`.

Don't:

- Invent ratings, counts, awards, testimonials, URLs or contact details.
- Rewrite Problem, CTA or other copy unless the user explicitly asks or approves alternatives.
- Use em dashes or "not X but Y" constructions.
- Use "seamless", "elevate", "unlock", "curated", "journey" or three-part rhetorical lists.
- Add stock photography, generated imagery, downloaded fonts or downloaded icons.
- Add scroll-reveal fade-ups to every block.
- Add a second gold primary button in the same viewport.
- Repeat the same card/grid rhythm in adjacent sections.
- Place text across faces or hands.
- Make a generic "media coverage" or "service benefits" heading dominate the page.

Voice: Indian English, plain, discreet and confident. Write like a real service, not a wellness spa or luxury template.

## 8. Responsive behaviour

- 980px: simplify wide grids and navigation proportions.
- 820px: collapse desktop navigation into a real drawer.
- 640px: switch sections to one-column layouts, reduce display sizes and remove decorative furniture.
- Hero: desktop left column, mobile stacked with visible subject.
- Store badges remain secondary and never compete with the primary booking action.
- The WhatsApp QR (verified to open wa.me/919147212865) shows on desktop only: hidden on touch devices and under 640px.
- Sticky bar (phones) appears only when no other booking CTA or the footer is on screen.
- Respect `prefers-reduced-motion`; do not add autoplay or mandatory motion.

## 9. Agent prompt guide

Before any UI change:

1. Read the three files in `docs/design/` and their precedence rules.
2. Read `AGENTS.md` and `.github/copilot-instructions.md`.
3. Treat `DESIGN.md` as a summary, never as a replacement for the detailed specs.
4. Keep copy in `src/data/*.ts`; never place invented copy in components.
5. Use existing design tokens and CSS patterns.
6. Preserve the existing React/Vite architecture and section order.
7. Do not add runtime dependencies or UI libraries.
8. Avoid stock, generated or downloaded replacement imagery.
9. Check the touched viewport sizes and sticky/overlay states.
10. Run typecheck, lint, build and the focused browser/test checks before reporting.
