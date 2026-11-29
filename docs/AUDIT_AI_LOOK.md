# AI-Look Audit

Status: T3 audit complete. No source or CSS files were changed.

Evidence sources:

- Fresh screenshots: `docs/screenshots/current/`
- Fold crops: `1440-fold.png`, `390-fold.png`
- Computed measurements: `docs/reviews/measurements.json`
- Web Interface Guidelines: `docs/reviews/web-design-guidelines.txt`
- Taste consistency report: `docs/reviews/taste-skill/report.json`
- Taste summary: `docs/reviews/taste-skill.txt`

| Section | Tell | Evidence | Proposed fix | Effort |
|---|---|---|---|---|
| Page-wide | Heading formula repeats the same high-impact gold accent pattern | The computed audit found 1 H2 containing a gold span at 1440 and 1 at 390, but the live T-D1 rule is not yet applied consistently across every section; many H2s use 64-80px display treatment. | Apply T-D1 selectively and make all unapproved H2 text white. | M |
| Hero | Desktop layout remains centred over the subject | `src/styles/sections/hero.css:35`, `.hero__content` uses `align-items: center` and `text-align: center`; the 1440 fold crop places the text over the subject. | Move desktop copy to a left-aligned max 620px column and expose the subject on the right. Preserve the mobile stacked layout. | L |
| Hero | Reassurance and navigation furniture are crowded | The hero contains proof chips, store badges, city links, a scroll cue and a primary CTA. Mobile also wraps the three chips under the button. | Remove the scroll cue; keep the primary button, one plain reassurance line, store badges and city line. | M |
| Page-wide | Section rhythm is repetitive | Adjacent sections repeatedly use centred headings and equal grids: reviews carousel, pillars grid, how-it-works grid, FAQ split and final CTA. | Alternate split, ruled ledger, full-bleed, carousel and compact editorial compositions. | L |
| Problem / Pillars / Pricing | Type scale is extreme at some breakpoints | Computed audit found 49 text nodes under 14px at 1440 and 56 at 390; the smallest was 12px. 6 of 8 paragraph nodes at 1440 are 14px. | Raise running copy to at least 16px desktop and 16px mobile; keep proof/caption text at 12px where appropriate. | M |
| Pricing / Services / How it works | Generic card chrome is prominent | Two rounded price cards use a glow/tint treatment, pillars use four equal columns, and service stage uses one framed media card. | Turn pricing into a ruled comparison; make pillars a ruled strip; avoid nested rounded containers. | L |
| Services | Text overlaps the therapist image and hands | `src/styles/sections/services.css:57` sets title/counter over the lower image; the measurement found text/image intersections for the count, title and tags at 1440 and 390. | Move service copy onto a calm solid panel or reserve a clear text-safe crop. | M |
| Problem / Pillars / Reviews | Copy rhythm reads like stock persuasion | Rhetorical Problem copy and repeated heading formulas are present. | Keep existing copy under T-D5; add alternatives to `docs/COPY_REVIEW.md` instead of rewriting. | M |
| Recognition | Proof is small beside a large section heading | The 224px mobile recognition section and 475px-equivalent desktop footprint contain two compact logos beside “Media coverage.” | Convert the label to a small eyebrow and reduce recognition to a compact, believable strip. | S |
| Final CTA | Closing support section lacks strong visual closure | Taste audit reports 68% empty area in the final CTA and no CTA in the last support block. | Add one deliberate closing visual or concise support composition and keep one clear booking action. | M |
| FAQ | FAQ is text-only at desktop and mobile | Taste audit found FAQ and review areas text-only. | Add a restrained visual, support panel or real document structure; do not add an unrelated stock photograph. | M |
| Mobile | Sticky bar is a bottom rail rather than an inline detail | The fixed bar occupies 79px and body clearance is enabled. It is functional but persistent. | Confirm the persistent bar is acceptable; retain because T3 must not change behavior. | S |

## Additional audit findings

### Gold and heading hierarchy

- Gold H2 spans: 1 at 1440 and 1 at 390.
- Section headings use multiple sizes. Taste reported 80px service/closing treatments beside smaller H2 sizes.
- “Media coverage,” “Service benefits,” “Real reviews from our clients” and other stock-style headings do not clearly name a product or buyer.

### Layout repetition

The 1440 and 390 measurements show adjacent sections using:

- Hero: currently centred stack.
- Recognition: ledger.
- Trust: split.
- Reviews: carousel.
- Problem: ledger.
- Pillars: centred grid.
- Services: full bleed.
- Pricing: centred grid.
- How it works: centred grid.
- FAQ: offset split.
- Closing CTA: centred block.
- Support/footer: ledger.

### Typography

- Smallest leaf text: 12px at both 1440 and 390.
- 49 leaf text nodes under 14px at 1440; 56 at 390.
- Six of eight measured running paragraph nodes at 1440 are 14px.
- The project token files already contain 16px running text tokens, but component CSS still uses smaller or inherited values in several proof and data states.

### Images and text

- The measurement detected text/image intersections in the hero and service stage.
- The 1440 and 390 fold crops confirm the hero subject is behind centred text.
- The service title and tags sit over the therapist image and do not have a calm solid text field.
- The service and QR assets need explicit dimensions/aspect ratios where missing.

### Focus and controls

Taste consistency found invisible or weak focus on carousel controls, review dots and service controls. Add project-wide `:focus-visible` styles using `--ring-on-dark`.

The city selector `select` has a visually hidden label. Add a visible label.

### Navigation and links

- The `+5 more` link points to `#cities`, but no `cities` element exists in the rebuilt page.
- The sticky and footer WhatsApp links are real external links.
- The live 9240 number may differ from the official 7603 number; no business contact change was made.

### Accessibility and guideline findings

- Preserve semantic `<button>` and `<a>` usage.
- The mobile menu exposes `aria-expanded` and `aria-controls`.
- Reduced motion is handled globally.
- The hero and service-stage images may need explicit dimensions/aspect ratios.
- Touch QR behavior is intentionally hidden.
- A project-wide visible `:focus-visible` rule is missing.
- Store and city lines may benefit from text sizing and spacing adjustments.

## Priority

1. Fix hero desktop alignment and text-over-face composition.
2. Remove the scroll cue and reduce hero furniture.
3. Add visible focus and the missing city-select label.
4. Repair or remove the broken `+5 more` link.
5. Replace centred grids and card chrome in pillars, pricing and how-it-works.
6. Raise running text and correct service-stage text contrast/crop.
7. Reduce generic heading formulas and recognition scale.
8. Add a closing CTA/visual to the final support section.
