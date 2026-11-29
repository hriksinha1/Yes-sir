# Redesign audit and verification, 29 Nov 2026

Baseline: `docs/reviews/taste-skill.txt` (design-taste-frontend consistency audit of the previous build)
and `docs/reviews/web-design-guidelines.txt`. Every finding was rechecked against the previous build in a
real browser before the redesign, then verified on the production preview (`vite preview`).

## 1. Discovery audit of the previous build (before any change)

| Area | What the browser and the code showed |
|---|---|
| Hero | A 6750×6750, 923 KB cut-out with a gold glow halo loaded at full size; three actions (book, two store badges) plus five city links competing; H1 did not name the service. |
| Photography | Six treatment photographs collaged with a duplicated badge seal; the services stage and QR rendered empty until scrolled; one photo file duplicated byte for byte. |
| Structure | Problem, Pillars, How it works and FAQ were text only; Pillars was a 120px strip; the "Prefer to talk first?" block sat flush under the closing CTA with no action. |
| Business data | Phone and WhatsApp numbers differed from the live site (+91 760 307 0744); relative review dates ("2 days ago") were hard-coded; four award images were misnamed. |
| System | Buttons in two heights; H3s from 16 to 80px; figures larger than H2s; carousel buttons showed no focus while off-screen; footer links 13px with small tap targets; Vite's purple default favicon was the site icon. |
| SEO | Client-rendered: the HTML a crawler received had no body content; `lang="en"`; no canonical, Open Graph or structured data. |

## 2. Baseline findings: status after the redesign

| Original finding | Still existed before redesign? | Correction | Verification |
|---|---|---|---|
| Hero clarity: H1 does not name the service (copy-headline) | Yes | The H1 now opens with the eyebrow "Male-to-male massage at home"; brand line kept as the spec requires | Checker: copy-headline WARN only (no FAIL) |
| Three actions in the hero (copy-actions) | Yes | Store badges and city links moved out; hero has one action plus a facts ledger | Checker: copy-actions WARN only |
| Text-only Problem, Pillars, Steps, Reviews, FAQ (no-visual, text-only) | Yes | Problem and Pillars merged into a worry → answer ledger with a photograph and icons; Trust pairs a 4:5 photo with the figures; FAQ carries the contact block with icons | Partly fixed; see waivers |
| Inconsistent CTA sizing (button-styles, two heights) | Yes | One button height (52px) everywhere; header button one size smaller | Checker: no more two-heights FAIL |
| Inconsistent heading hierarchy (heading-scale) | Yes | One H2 size; display H3s at `title-4`; figures at `title-1`, never above H2 | Remaining FAIL is the FAQ accordion H3 (waived) |
| Poor vertical rhythm, sections flush (flush, section-gaps) | Yes | One `--section-pad` token; the flush "Prefer to talk first?" section removed | Remaining flush FAILs are the full-bleed photos (waived) |
| Service presentation (dark stage, 80px H3, pill tags, 8px dots) | Yes | Six-service index as an ARIA tablist beside a 16:10 photo stage | Playwright: tabs by click and arrow keys |
| Unverified contact information (phone-number) | Yes, and wrong | Phone and WhatsApp updated to the live site's +91 760 307 0744; email and reply time confirmed there | Playwright asserts the tel, wa.me and mailto targets and that the old numbers are gone |
| Incorrect navigation target ("+5 more" → missing #cities) | Fixed earlier | Every in-page link checked | Playwright: every `href="#…"` resolves |
| Missing visible focus (focus-visible on carousel buttons) | Yes | Global smooth scrolling removed, so focus scrolls the control into view at once; 2px gold ring (white on gold) | Checker: focus-visible PASS |
| Inconsistent link styles | Yes | One text-link look (gold, drawn underline); footer links one look | Checker: link-styles PASS |
| Text contrast over photos (service count 4.1:1) | Yes | No text sits on a photograph any more | Checker: contrast PASS; axe: no colour-contrast violations |
| Missing CTA action at the end (cta) | Yes | The closing spread ends with Book a Massage, offer and store links | Checker: cta WARN only |
| Image treatment inconsistency | Yes | One grade token, one corner radius, one scrim system | Visual review at 8 viewports |
| Mobile overflow and awkward breaks | Partly | 390/375 checked; proof line balanced; tag separators lead every item | Playwright and shots: 0px horizontal overflow at all 8 viewports |
| Hero photo weight (photo-weight) | Yes | Responsive WebP 640–1672w, the LCP image preloaded with matching `imagesizes` | Initial transfer 356 KB at 1440, 278 KB at 390; CLS 0.000 |
| Tap sizes under 44px (footer, dots, city links) | Yes | Every control at least 44px; footer links 36px on desktop, 44px on phones | Checker: tap-size PASS |
| Skip link (skip-link) | Yes | Skip link is the first tab stop and moves focus to `#main` | Playwright |
| Field label hidden (field-label) | Yes | Visible label "Check your city" | Checker: field-label PASS; axe |
| Share metadata (share-meta) | Yes | Title, description, canonical, Open Graph, Twitter card, 1200×630 share image | Checker: share-meta PASS |

## 3. Checker results after the redesign

`consistency.mjs` (taste skill, read-only review) on the production preview at 1440 and 390:
56 FAIL / 22 WARN at 1440 and 38 FAIL / 7 WARN at 390. **The checker does not pass.** Most remaining
FAILs come from the kit's own layout grammar, which conflicts with this brand's documented system.
Each is listed with the reason it stays:

| Check | Count | Why it stays |
|---|---|---|
| section-height, one-section, one-heading, section-tile, hero-screen (1440) | 41 | The kit requires every section to be exactly one or two screens tall. Content height here follows the architecture spec's section budgets; forcing screen-tiled sections would pad short sections with empty space. |
| container-edges, row-lines, flush | 19 | Full-bleed photographs in the hero and closing spread, and supporting copy aligned to a split line, are deliberate editorial devices; the kit also requires its own `.wrap` class. |
| section-air | 7 | The kit forbids hairlines inside a section. `DESIGN.md` and the colour system make hairlines the brand's depth device ("luminance and hairline borders before shadows"). |
| no-visual, text-only | 11 | How it works, Pricing, Reviews and FAQ have no further authentic photography to use; the brief forbids reusing a photograph or fabricating imagery. |
| split-pair | 6 | Problem and services intros align the heading and its photo or lead on the bottom line on purpose. |
| button-styles, same-action | 4 | Gold is reserved for "Book a Massage" and limited to one per viewport, so the header copy of that action is an outline pill while another booking CTA is in view (`docs/design/yes-sir-color-system.md`, Section 9.2). Store badges keep their badge shape. |
| heading-scale | 3 | FAQ questions are H3s (accordion pattern) set in Poppins 600 per the typography spec, smaller than the display H3s. |
| phone-number | 2 | The kit bans real phone numbers on sample pages; this is the business's published support number. |
| scroll-reveal | 2 | The header button changes colour when a booking CTA enters view (the one-gold rule), which the checker reads as a reveal. Content never waits for the scroll. |
| copy-headings, run-on | 2 | Section headings are the business's approved copy from the architecture spec. |
| focus-ring | 1 | `#main:focus { outline: none }` applies only to the programmatic focus target of the skip link (`tabindex="-1"`), the standard pattern. |

## 4. Commands and results (production build)

| Command | Result |
|---|---|
| `npm run typecheck` | Passed, no output |
| `npm run lint` | Passed, 0 warnings, 0 errors |
| `npm run build` | Passed: client build, SSR build, prerender wrote the full page into `dist/index.html` (52 kB) |
| `npm run test` (Playwright: chromium, chromium-mobile, webkit) | chromium and chromium-mobile: 30 of 30 passed (15 tests each, including axe WCAG 2.2 A/AA at 1440 and 390). webkit: 15 failed to launch because this machine lacks WebKit's system libraries (`Host system is missing dependencies to run browsers`); not run, not passed. |
| `npm run shots` | 8 viewports captured to `docs/screenshots/redesign/`, horizontal overflow 0px at each |
| Taste `consistency.mjs` | See Section 3 |

## 5. Not verified

- WebKit / Safari behaviour (could not launch here).
- Real-device touch, iOS safe areas and a real 4G Lighthouse run. LCP on localhost is not a field number and is not claimed.
- Screen-reader output was not checked by hand; only axe and the keyboard tests ran.
- The city pages (`/male-to-male-massage-{city}`), `/how-it-works` and the policy pages were not fetched.
