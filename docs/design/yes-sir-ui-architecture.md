# Yes Sir — Landing Page UI Architecture

**Scope:** the main landing page (`/`) of https://yes-sir.in/, as redesigned at https://yessir-pearl.vercel.app/ (repo `hriksinha1/Yes-sir`).
**Structure:** 8-part persuasion narrative — Hero → Social proof → Problem statement → Solution/value → How it works → FAQ → CTA → Footer.
**Companion files:** `yes-sir-color-system.md` (colour), `yes-sir-typography-system.md` (type).
**Document date:** 29 Nov 2026.

---

## 0. How to read this document

### 0.1 Provenance tags

Every spec value carries a tag so you know how far to trust it.

| Tag | Meaning |
|---|---|
| **[BUILT]** | Read from the redesign's source (`src/App.tsx`, `src/index.css`). Exact. |
| **[MEAS]** | Measured in the rendered redesign (Chrome, real layout) at 1440, 768 and 390 px widths. Exact for that viewport. |
| **[LIVE]** | Taken from the original https://yes-sir.in/ (copy or claim already published by the business). |
| **[NEW]** | Proposed in this document. Not in the redesign yet. Safe to build, but it is a design decision, not an observation. |
| **[VERIFY]** | A claim or value the business must confirm before it ships. |

### 0.2 What changed versus the current redesign

The redesign is a faithful, screenshot-led reconstruction of the live site. It has 13 content blocks in the order the original uses. This document re-composes those same blocks (plus three small additions) into the 8-part narrative you asked for. **No existing asset, price or claim is dropped; three things are new**: a Problem statement, a "without the thing they fear" line in the Hero, and a closing CTA section.

### 0.3 Numbering

The page has **8 narrative sections**; this document's chapters are numbered differently. Chapter 3 is narrative section 1 (Hero), chapter 4 is section 2 (Social proof), chapter 5 is section 3 (Problem), chapter 6 is section 4 (Solution), chapter 7 is section 5 (How it works), chapter 8 is section 6 (FAQ), chapter 9 is section 7 (CTA) and chapter 10 is section 8 (Footer). Sub-blocks inside a section use letters (2a, 2b, 2c; 4a, 4b, 4c).

### 0.4 Measurement notes (be honest about limits)

- Section heights were measured by loading the live redesign in same-origin iframes at 1440, 768 and 390 px. Media queries apply to iframe width, so layout is real. The iframe was 900 px tall, so **hero heights depend on that viewport height** (see 2.2).
- The browser window could not be resized below 1920 px, which is why the iframe method was used. Pixel values below are therefore for those three widths only; values at other widths come from the CSS.
- `src/index.css` and `src/App.tsx` in the zip and in the GitHub repo are identical (one commit, `d7a053a`). The repo lacks `public/` (images, fonts).

---

## 1. Page narrative at a glance

### 1.1 The story in one paragraph

A man in one of ten Indian cities wants to unwind, but he is wary: *Who is going to show up? Is it private? What will it really cost? Is it awkward?* The page opens with the result he wants and the fear removed (Hero), proves other men did this safely (Social proof), names the hesitation out loud (Problem), shows how Yes Sir answers each fear (Solution), makes the next step feel trivial (How it works), clears the remaining objections (FAQ), asks once, clearly (CTA), and leaves a complete set of exits (Footer).

### 1.2 Section map

| # | Section | Job in the story | Reader's question | Current blocks used |
|---|---|---|---|---|
| 1 | Hero | Promise the result, remove the fear | "Is this for me?" | `Hero` |
| 2 | Social proof | Prove it is safe and popular | "Do other men trust this?" | `TrustSection`, `ReviewsSection`, `RecognitionSection` |
| 3 | Problem statement | Name the hesitation | "Do they understand my worry?" | **[NEW]** |
| 4 | Solution / value | Answer each worry with a feature | "What exactly do I get?" | `Benefits`, `ServicesSection`, `PricingSection`, `CitiesSection` |
| 5 | How it works | Make acting feel easy | "How hard is it?" | `HowItWorks` |
| 6 | FAQ | Clear leftover objections | "What about…?" | `FaqSection`, `SeoSection` |
| 7 | CTA | Ask for the booking | "OK — where do I go?" | **[NEW]** closing block + `WhatsAppSection` + `ContactStrip` |
| 8 | Footer | Navigation, legal, trust | "Where else can I go?" | `SiteFooter` |

### 1.3 Current order → proposed order

Current `<main>` order [BUILT]: `Hero, TrustSection, ReviewsSection, HowItWorks, Benefits, WhatsAppSection, PricingSection, CitiesSection, ServicesSection, SeoSection, FaqSection, RecognitionSection, ContactStrip`, then `SiteFooter`.

| Current block | Moves to | Change |
|---|---|---|
| `Hero` | 1 Hero | Add fear-removal line and proof chips (3.4). |
| `TrustSection` | 2 Social proof | Unchanged content. Becomes 2b. |
| `ReviewsSection` | 2 Social proof | Unchanged. Becomes 2c. |
| `RecognitionSection` | 2 Social proof | **Moved up** from near the bottom. Becomes a compact 2a strip. |
| *(none)* | 3 Problem | **[NEW]** |
| `Benefits` | 4 Solution | Expanded from 3 to 4 items, each tied to a fear (6.2). |
| `ServicesSection` | 4 Solution | Moved after Benefits; copy unchanged. |
| `PricingSection` + `CitiesSection` | 4 Solution | Merged into one "Pricing & coverage" block. |
| `HowItWorks` | 5 How it works | Moved after Solution. |
| `FaqSection` | 6 FAQ | Questions re-ordered by objection weight (8.2). |
| `SeoSection` | 6 FAQ | Moved under the FAQ as a collapsed "About" block so the text stays crawlable (8.4). |
| `WhatsAppSection` | 7 CTA | Becomes the secondary channel inside the closing CTA. |
| `ContactStrip` | 7 CTA | Becomes the tertiary row of the closing CTA. |
| *(none)* | 7 CTA | **[NEW]** closing headline + primary button. |
| `SiteFooter` | 8 Footer | Unchanged structure; fixes in 10. |

### 1.4 Vertical rhythm of the new page

The 8 parts, with proportions at 1440 px (heights [MEAS] from the current build; "after" is estimated from the merged blocks — treat as [NEW] budget):

| Part | Current height (px, 1440) | Target budget |
|---|---|---|
| Header (fixed on top of hero) | 76 | 76 |
| 1 Hero | 900 (viewport-tall) | `min(100svh, 920px)`, floor 720 |
| 2 Social proof | 811 + 814 + 475 = 2,100 | ≤ 1,750 (awards become a 160 px strip) |
| 3 Problem | — | ≈ 560 |
| 4 Solution | 120 + 950 + 881 + 824 = 2,775 | ≈ 2,400 (merge pricing + cities) |
| 5 How it works | 608 | 608 |
| 6 FAQ | 887 + 875 = 1,762 | ≈ 1,300 (SEO text collapsed) |
| 7 CTA | 644 + 130 = 774 | ≈ 720 |
| 8 Footer | 471 | 471 |

---

## 2. Global layout system

### 2.1 Container, grid and spacing [BUILT]

| Token | Value | Source |
|---|---|---|
| Content width | `--content: 1240px` | `:root` |
| Container | `width: min(calc(100% - 48px), 1240px)`; **36 px gutter total at ≤820, 32 px total at ≤640** | `.container`, media queries |
| Section padding (desktop) | `clamp(72px, 8.5vw, 124px)` top and bottom | `.section` |
| Section padding (≤640) | `68px` | media query |
| Body text | 15px / 1.65 (14px at ≤640) | `body` |
| Breakpoints | 980 (tablet), 820 (nav collapses), 640 (phone) — all `max-width` | media queries |

At 1440 px the section padding is 8.5vw = 122.4 px; it reaches the 124 px cap at 1459 px and above.

### 2.2 Heights by width [MEAS]

Doc height: **9,390 px at 1440**, **8,890 at 768**, **10,757 at 390** (current page, 13 blocks).

| Block | 1440 | 768 | 390 |
|---|---|---|---|
| Header | 76 | 70 | 70 |
| Hero | 900* | 900* | 780 |
| Trust | 811 | 1,054 | 962 |
| Reviews | 814 | 608 | 774 |
| How it works | 608 | 455 | 690 |
| Benefits | 120 | 140 | 246 |
| WhatsApp | 644 | 465 | 714 |
| Pricing | 881 | 728 | 986 |
| Cities | 824 | 672 | 1,024 |
| Services | 950 | 823 | 865 |
| SEO prose | 875 | 722 | 854 |
| FAQ | 887 | 950 | 980 |
| Awards | 475 | 495 | 559 |
| Contact strip | 130 | 130 | 202 |
| Footer | 471 | 748 | 1,122 |

\* On desktop the hero is `min(100svh, 920px)` with a 720 px floor; at ≤820 it is `min(100svh, 900px)` with a 760 px floor; at ≤640 it is `auto` with a 780 px floor. The iframe was 900 px tall, so the desktop and tablet figures are 900. On a 1080-tall desktop the hero would be 920; on a 667-tall phone it is 780 (the floor).

### 2.3 Rules that apply to every section

1. One `<h2>` per section, with an `aria-labelledby` pointing to it. The hero owns the only `<h1>`.
2. Every section starts with the same three-line header block: optional eyebrow → H2 → optional one-line sub.
3. One primary (gold) button per viewport. A second button in the same view is outline.
4. Never two carousels adjacent. (Reviews and Services both use one; the new order separates them with Problem, Pricing and Cities.)
5. Dark only. Section backgrounds alternate between `--black` `#050505` and a literal `#0a0a0a` [BUILT]. (`--black-soft: #0c0c0c` is defined but never used — either use it in place of `#0a0a0a` or delete it.) See the colour file for the full ramp.
6. Section anchors: `#top`, `#trust`, `#problem`, `#solution`, `#pricing`, `#cities`, `#services`, `#how-it-works`, `#faq`, `#book`, `#contact`.

### 2.4 Tokens used here (full definitions in the companion files)

| Role | As-built value [BUILT] | Brand value in the colour file | Note |
|---|---|---|---|
| Gold | `#ffb916` | `#F9BA17` | Redesign drifted slightly (OKLCH hue 80.4° vs 83.2°). Pick one — see decision 2 in section 20. |
| Gold hover | `#efaa0c` | derived from `#F9BA17` | |
| Page black | `#050505` | `#09090B` ink | |
| White | `#f8f7f4` | `#FFFFFF` | |
| Muted text | `#bbb9b5` | white-alpha ramp | |
| Line | `rgba(255,255,255,.14)` | yellow-alpha / white-alpha | |

Contrast (computed): gold on page black **11.84:1**; white on page black **19.02:1**; muted on page black **10.40:1**; dark text on gold buttons **11.01:1**; footer grey `#95938F` on `#070707` **6.57:1**. All pass WCAG AA/AAA for text. The 14 % white hairline on black is **1.38:1** — fine for decorative borders, **not** acceptable as the only indicator of a control or focus.

---

## 3. Section 1 — Hero: the result he wants, without the thing he fears

### 3.1 Job

In five seconds the visitor must understand: *what it is* (male-to-male home massage), *the result* (feeling reset, at home), and *that the scary parts are handled* (privacy, stranger risk, price).

### 3.2 The result and the fear (the strategy line)

| | Statement |
|---|---|
| **Result he wants** | To unwind properly — relief from desk strain or travel — in his own space, on his own schedule. |
| **The thing he fears** | Awkwardness, not knowing who walks in, being seen, and a price that changes at the door. |
| **The promise** | A verified male therapist at the door in 60–90 minutes, private, from ₹999+GST, nothing hidden. |

Every claim in that promise is already published by the business: "60–90 Mins Delivery" and "Express service" (service tags and benefits), "Verified Therapists", "100% safe & private", "no hidden charges" (pricing subhead), "Starting from ₹999+GST" (hero).

### 3.3 Anatomy (desktop, 1440)

```
┌───────────────────────────── Header 76px (container 1240) ─────────────────────────────┐
│ Logo        About · Book Massage · Book YesRoom · How It Works · Contact · Blog  [Apply]│
├────────────────────────────────────────────────────────────────────────────────────────┤
│ Hero image (full-bleed, object-fit cover) + shade gradient                             │
│                                                                                        │
│   H1  Elite Pampering                       ← League Spartan 700, 96/91.2, −0.045em    │
│       for Men, by Men.                         (second line: "for Men," in italic em)  │
│   Sub  one sentence: result + fear removed  ← Poppins 18/29.7, max 656 wide            │
│   [ Book a Massage → ]  270×58 gold                                                    │
│   Reassurance chips: 100% private · Verified therapists · No hidden charges [NEW]      │
│   [App Store 174×48] [Google Play]                                                     │
│   Currently serving in 10 cities  ⌖ Kolkata ⌖ Mumbai ⌖ Delhi ⌖ Gurgaon ⌖ Noida +5 more │
│                                                                                 ⌄ scroll│
└────────────────────────────────────────────────────────────────────────────────────────┘
```

### 3.4 Copy

| Element | As-built [BUILT] | Proposed [NEW] | Reason |
|---|---|---|---|
| H1 | Elite Pampering *for Men,* by Men. | **Keep.** | It is the brand line and already carries "for men, by men" — the fear of a mixed or ambiguous service. |
| Eyebrow | — | `Male-to-male massage at home` | Search and clarity; says exactly what it is before the poetic H1. |
| Sub | Book verified male therapists for private massage at home. Starting from ₹999+GST. | **A verified male therapist at your door in 60–90 minutes. Private, professional, from ₹999+GST — no salon, no awkwardness, no surprises.** | Adds result (time), removes three fears in 17 words. |
| Primary CTA | Book a Massage | **Keep** | Specific verb + object. |
| Chips | — | `100% private` · `Verified therapists` · `No hidden charges` | Fear-removal, each tied to a published claim. |
| Coverage | Currently serving in **10 cities** + 5 city links + "+5 more" | **Keep** | Answers "is it in my city" without a click. |
| Store links | App Store / Google Play badges | **Keep** (secondary) | Many bookings happen in the app. |

Alternative sub-line if the business wants a shorter version: *"Verified male therapists. Private sessions at home. From ₹999+GST."*

### 3.5 Specs

| Property | Value | Tag |
|---|---|---|
| Height | desktop `min(100svh, 920px)` with 720 floor; ≤820: floor 760, `min(100svh, 900px)`; ≤640: floor 780, `height: auto` | [BUILT] |
| H1 | League Spartan 700, **96 px / 91.2 px (0.95)**, letter-spacing **−4.32 px (−0.045em)**; ≤820: `clamp(3.15rem,10vw,5rem)`; ≤640: `clamp(3rem,13vw,4.5rem)` | [MEAS]/[BUILT] |
| H1 box | 648 × 190 px | [MEAS] |
| Sub | Poppins 400, 18 / 29.7 px, 656 px wide; 14 px at ≤640 | [MEAS]/[BUILT] |
| Primary CTA | 270 × 58 px, Poppins 700 15 px; ≤640: `min(100%, 320px)` × 54 | [MEAS]/[BUILT] |
| Store link | 174 × 48 px | [MEAS] |
| City link | 74 × 21 px, Poppins 600 13 px (11 px at ≤640) | [MEAS]/[BUILT] |
| Content padding | top 95 (≤820) / 125 (≤640), bottom 76 (≤640) | [BUILT] |
| Image | `hero.webp`, `fetchPriority="high"`; mobile `object-position: 54% center` | [BUILT] |
| Shade (mobile) | `linear-gradient(180deg, rgba(0,0,0,.5), rgba(0,0,0,.18) 30%, rgba(0,0,0,.74))` + `linear-gradient(90deg, rgba(0,0,0,.3), rgba(0,0,0,.15))` | [BUILT] |
| Chips | Poppins 500 12 px, 8 px 12 px padding, 1 px `--line` border, gold check 14 px, 8 px gap, margin-top 18 px | [NEW] |

### 3.6 States and behaviour

- CTA hover: `--gold-deep` background, 180 ms ease [BUILT pattern]. Focus-visible: 2 px `--white` ring with 2 px offset [NEW].
- Scroll cue (`.hero__scroll`) links to `#trust`.
- Header becomes a drawer ≤820 px; the toggle exposes `aria-expanded` and `aria-controls="mobile-navigation"` [BUILT].
- Reduced motion: a global `prefers-reduced-motion` rule already neutralises transitions and animations [BUILT]; new motion must stay inside it.

### 3.7 Accessibility, SEO, performance

- `<h1 id="hero-title">`; hero `<section aria-labelledby="hero-title">`.
- The hero image has meaningful alt text [BUILT].
- **Performance risk:** `hero.webp` is **6750 × 6750 px, 923 KB** and used full-bleed. Ship a 2400 px wide AVIF/WebP at ≤250 KB plus `srcset` (800/1200/1600/2400). Preload only the one the LCP uses.
- `<title>`: "Yes Sir — Male Massage at Home" [BUILT]. Proposed: `Male Massage at Home in India | Verified Male Therapists | Yes Sir` [NEW].
- Set `<html lang="en-IN">` (currently `en`).

### 3.8 Analytics

`hero_cta_click` (label: book), `store_click` (store: ios/android, placement: hero), `city_click` (city, placement: hero), `scroll_cue_click`.

---

## 4. Section 2 — Social proof

### 4.1 Job

Convert "interesting" into "trusted" using three kinds of evidence, in this order: **authority** (recognitions, 160 px strip), **scale and safety** (1,50,000+ men, badges, photography), **voice of customers** (reviews).

### 4.2 Order inside the section

1. **2a Recognition strip** — six logos in a single row, 160 px high. (Currently a full 475 px section near the page bottom.)
2. **2b Trust** — stat, badges, gallery.
3. **2c Reviews** — one review at a time with controls.

### 4.3 2a Recognition strip

| Property | Value |
|---|---|
| Items | DPIIT Startup India recognition, BBC coverage of Yes Sir, EIILM recognition, KVARYS International, Business Standard coverage, ANI News coverage [BUILT, in this order] |
| Label (eyebrow) | `Recognised by` [NEW] — replaces the H2 "Awards & recognitions" when used as a strip; keep the H2 visually hidden if the strip stays a landmark |
| Layout | `repeat(6, 1fr)`, gap 26 px, margin-top 48 px at ≥981; 3 columns at ≤980; 2 columns, gap 15 px, margin-top 30 px at ≤640 [BUILT] |
| Item box | 185 × 120 px at 1440 [MEAS]; `min-height: 92px` at ≤640 [BUILT] |
| Treatment | Logos at 60 % opacity, 100 % on hover [NEW]; no colour inversion |
| Asset fix | The six PNGs are 1200 × 1200 px (92–235 KB each) but display at ~185 × 120. Re-export at 400 px square WebP (≈8–15 KB). |
| Claims | Do not add dates or "Winner" text unless the business supplies them [VERIFY]. |

### 4.4 2b Trust

Copy [BUILT]:

- H2: **A growing community of men choosing better care.**
- Body: A private, professional way to make time for your wellbeing — delivered by verified male therapists, at home or in a YesRoom.
- Stat: **1,50,000+** — "Men have trusted Yes Sir" (Indian digit grouping; `en-IN` format) [LIVE].
- Badges: 100% privacy · LGBTQ friendly · Certified therapists (three 500 px PNGs).

Specs:

| Property | Value | Tag |
|---|---|---|
| Layout | 2 columns at ≥981 (`.trust-layout` 1240 × 566); 2 columns with 38 px gap at ≤980; 1 column with 48 px gap at ≤820; 36 px gap at ≤640 | [MEAS]/[BUILT] |
| Gallery | 620 × 465 px at 1440; ≤820: `min(100%,620px)` × min-height 430, ≤640: min-height 330 | [MEAS]/[BUILT] |
| Gallery composition | main image, top-right inset, bottom inset, circular seal (`trust-badge-1`); ≤640: main 76 % high; insets 44 % × 39 % and 45 % × 43 %; borders 5 px; seal 65 × 65 | [BUILT] |
| Badges | 66 × 66 px at 1440; 58 × 58 at ≤640; gap 10 px at ≤640 | [MEAS]/[BUILT] |
| H2 | League Spartan 700, 60 / 62.4 px, −2.1 px (−0.035em); ≤640 `clamp(2.15rem,10vw,3.2rem)` | [MEAS]/[BUILT] |
| Total height | 811 (1440) / 1,054 (768) / 962 (390) | [MEAS] |

Notes:

- The `1,50,000+` figure is the business's own claim [LIVE]. Add a "as of" date in the CMS or source file so it can be updated, and **[VERIFY]** it before launch.
- The seal in the gallery duplicates the first badge (same file twice on one screen). Replace the seal with a distinct trust mark, or drop it on ≤640 where it adds 65 px of clutter.
- The three badge alt texts are good ("100% privacy", "LGBTQ friendly", "Certified therapists").

### 4.5 2c Reviews

Copy [BUILT] — six reviews, each with name, relative date, source:

| # | Name | Source | Date label | Opening words |
|---|---|---|---|---|
| 1 | Nicholas Kumar | Google | 2 months ago | "Amazing service. Well trained professionals…" |
| 2 | Lalit Chetan | Play Store | 9 days ago | "The masseuse was really professional and polite…" |
| 3 | Govind Naidu | Google | 2 days ago | "The massage services provided by Yes Sir are really very good…" |
| 4 | Shagnik Bhattacharyya | Play Store | 1 month ago | "I have been using this app for a couple of days…" |
| 5 | Rahul Raja | Google | 4 months ago | "Its been two very pleasant experiences…" |
| 6 | Ankur Poddar | Play Store | 12 days ago | "Great app with easy booking, punctual therapist…" |

Specs and behaviour:

| Property | Value | Tag |
|---|---|---|
| H2 | **Real reviews from our clients** | [BUILT] |
| Layout | heading row with prev/next controls on the right; ≤640 stacks | [BUILT] |
| Quote | **Poppins 400, 28.8 px / 44.64 px**, 920 px wide at 1440; ≤640: 1.2rem / 1.58 | [MEAS]/[BUILT] |
| Footer | avatar initial (aria-hidden), name (strong), `date · source` (small) | [BUILT] |
| Controls | `aria-label="Previous review"` / `"Next review"`; dots with `aria-current="true"` | [BUILT] |
| Live region | `aria-live="polite"` on the `<article>` | [BUILT] |
| Total height | 814 (1440) / 608 (768) / 774 (390) | [MEAS] |

Issues and proposals:

- **Relative dates go stale.** "2 days ago" is hard-coded in the source, so it is wrong the day after launch. Store an ISO date and render "Month YYYY", or label the block "Recent reviews from Google and Play Store" and drop the dates.
- **`aria-live="polite"` on a carousel** makes a screen reader announce every change, including when the user clicks a dot. Fine for button-driven changes; make sure there is **no auto-rotation** (there is none now).
- Add a source link or "See all reviews on Google / Play Store" text link [NEW] — it makes the proof checkable. Use only links the business can supply [VERIFY].
- Do not add star ratings or an aggregate score unless taken from the platforms, with the date.
- **Type deviation (honest note):** the quote is Poppins at 28.8 px. The typography file's pairing rule says League Spartan for text ≥ 20 px. For long, mixed-case sentences (here up to ~300 characters), Poppins reads better; amend the rule to "League Spartan for uppercase labels and headings; Poppins for any running sentence, at any size".
- The oversized quote mark (`.review__mark`) is `aria-hidden`; good.

### 4.6 Analytics

`review_next`, `review_prev`, `review_dot` (index), `trust_badge_view` (IntersectionObserver), `recognition_view`.

---

## 5. Section 3 — Problem statement [NEW]

### 5.1 Job

Say the visitor's hesitation out loud so he feels understood, and so the Solution that follows reads as an answer instead of an ad. The redesign has no such section today.

### 5.2 Rules for the writing

1. Use the visitor's voice ("you"), short sentences, no shaming.
2. Only name worries the business already addresses on its own site: privacy, who the therapist is, price clarity, hassle of going out, boundary/hygiene (all appear in the FAQ and SEO copy).
3. **No invented statistics.** Do not write "73 % of men…". Use qualitative statements only.
4. Do not mention competitors or other providers.
5. Do not imply anything sexual; the brand's voice is wellness and professionalism.

### 5.3 Copy [NEW]

| Element | Copy |
|---|---|
| Eyebrow | `Before you book` |
| H2 | **You want to unwind. You don't want the awkward part.** |
| Sub | Most men put off a proper massage for the same few reasons. Here is how we think about each. |
| Pain 1 — title | Who is actually coming? |
| Pain 1 — text | Not knowing who turns up at your door is reason enough to skip it. |
| Pain 2 — title | Who will know? |
| Pain 2 — text | Privacy matters when it is your home, your address and your schedule. |
| Pain 3 — title | What will it really cost? |
| Pain 3 — text | A price that changes after you have said yes is worse than no price. |
| Pain 4 — title | Is it worth the trip? |
| Pain 4 — text | Travel, queues and a crowded salon can cancel out the relaxation. |
| Bridge line | **None of that has to be part of it.** |

Each pain maps one-to-one to a Solution item in 6.2 (the "answer" column), which is what makes the story hold.

### 5.4 Layout [NEW]

Visual language is borrowed from existing patterns (hairline dividers like `.benefit`, numbered rows like `.step`) so the page stays coherent.

```
Desktop ≥981                                                     Tablet ≤980 / Phone ≤640
┌───────────────────────┬────────────────────────────────┐       Heading
│ eyebrow               │ 01  Who is actually coming?    │       eyebrow · H2 · sub
│ H2 (max 12ch/line)    │     text                       │       ── pain 1 ──
│ sub                   │ ─────────────────────────────  │       ── pain 2 ──
│                       │ 02  Who will know?             │       ── pain 3 ──
│                       │ ...                            │       ── pain 4 ──
└───────────────────────┴────────────────────────────────┘       bridge line (gold)
        bridge line (gold, League Spartan 700 28/1.1) spans both columns
```

| Property | Value |
|---|---|
| Section background | `#0a0a0a` (the alternate band used by neighbouring sections) |
| Padding | `clamp(72px, 8.5vw, 124px)` (68 px ≤640) |
| Grid | `grid-template-columns: 5fr 7fr; gap: 64px` ≥981; 1 column, gap 36px ≤820 |
| H2 | League Spartan 700, `clamp(2.15rem, 4.2vw, 3.75rem)`, line-height 1.04, −0.035em, `text-wrap: balance` |
| Pain row | padding 28 px 0, bottom border 1 px `--line`; number Poppins 700 13 px gold; title Poppins 600 18 px white; text Poppins 400 15/1.65 muted, max 52ch |
| Bridge | League Spartan 700, 28 px / 1.1, gold, margin-top 48 px |
| Height budget | ≈ 560 px at 1440; ≈ 900 px at 390 |
| Motion | none required; optional 12 px fade-up on enter (covered by the existing reduced-motion rule) |

### 5.5 Markup [NEW]

```tsx
<section className="problem-section section" id="problem" aria-labelledby="problem-title">
  <div className="container problem-layout">
    <div className="problem-heading">
      <p className="eyebrow">Before you book</p>
      <h2 id="problem-title">You want to unwind. You don’t want the awkward part.</h2>
      <p>Most men put off a proper massage for the same few reasons. Here is how we think about each.</p>
    </div>
    <ol className="problem-list">
      {problems.map((p, i) => (
        <li key={p.title}>
          <span>{String(i + 1).padStart(2, '0')}</span>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </li>
      ))}
    </ol>
    <p className="problem-bridge">None of that has to be part of it.</p>
  </div>
</section>
```

### 5.6 Analytics

`problem_view` only. No clicks in this section, on purpose.

---

## 6. Section 4 — Solution / value

### 6.1 Job

Answer each worry named in Section 3 with a concrete feature, then show what the service includes (Services), what it costs (Pricing) and where it works (Cities). The order inside the section follows the visitor's questions: *Why trust you → What do I get → What does it cost → Is it in my city.*

### 6.2 4a Value pillars (Benefits, expanded) [NEW from BUILT]

Current Benefits [BUILT] — three items in a 120 px strip: **60–90 min** (Express service), **100% safe & private** (Discreet, professional care), **Human support** (Real people, when you need us).

Proposed — four items, one per pain, with a headline fact:

| Pain (Section 3) | Pillar headline | Proof line | Existing claim used |
|---|---|---|---|
| Who is actually coming? | **Verified male therapists** | Identity checks, training review and onboarding before they appear in the app. | FAQ "How are therapists verified?" |
| Who will know? | **100% safe & private** | Discreet bookings; therapist details shared securely. | Benefits + FAQ |
| What will it really cost? | **Clear pricing** | From ₹999+GST in Kolkata, ₹1,599+GST elsewhere. No hidden charges. | Pricing section |
| Is it worth the trip? | **60–90 min, at your door** | Pick a slot between 8 AM and 11 PM. | Benefits + How it works |

Keep "Human support — Real people, when you need us" as a fifth, smaller line in the strip or move it to the CTA section (it is a support promise, not a booking fear).

Specs [BUILT, extend]:

| Property | Value |
|---|---|
| Layout | single row (`repeat(3, 1fr)` as built → 4 columns proposed) with 1 px `--line` dividers; 1 column ≤640 with `min-height: 76px` per item |
| Strip height | 120 px (1440), 140 (768), 246 (390) for the current three items [MEAS]; the four-item version is ≈ 150 px at 1440 |
| Item | icon 24 px (gold) + strong (Poppins 600 15 px white) + small (Poppins 400 12–13 px muted) |
| Alt for the check icon | the check is decorative (`aria-hidden`) |

### 6.3 4b Services

Copy [BUILT]: H2 **Our services**, sub "Premium, on-demand experiences designed exclusively for men."

| # | Service | Tags | Action | Link target |
|---|---|---|---|---|
| 01 | Massage Therapy | Male-to-Male · Verified Therapists · 60–90 Mins Delivery | See Profiles | `/home` (booking) |
| 02 | Yes Room | Male-to-Male · A/C Rooms · Shower Facility · Wi-Fi · Packaged Water | Book Yes Room | `/yesroom` |
| 03 | Looks Makeover | Apparel Styling · Hair Styling · Beard Styling | Request Callback | `/contact-us` |
| 04 | Fitness Training | Personalized Training · Customized Diet · At Home Workout | Request Callback | `/contact-us` |
| 05 | Meditation Lesson | Mantra Meditation · FREE of Cost · Spiritual Guidance | Request Callback | `/contact-us` |
| 06 | Body Hair Removal | Trained Experts · Painless Hair Removal · Full Body Coverage | Request Callback | `/contact-us` |

Specs:

| Property | Value | Tag |
|---|---|---|
| Stage | 1240 × 540 px at 1440; `min-height: 500px` at ≤640 | [MEAS]/[BUILT] |
| Tags | pill 111 × 38 at 1440 (Poppins 400 12 px); ≤640 padding 7 px 10 px, 10 px text | [MEAS]/[BUILT] |
| Mobile shade | `linear-gradient(0deg, rgba(0,0,0,.84), rgba(0,0,0,.16) 85%)`; content bottom-aligned, padding 24 px 20 px | [BUILT] |
| Controls | prev/next + dots; counter "01 / 06" | [BUILT] |
| Height | 950 (1440) / 823 (768) / 865 (390) | [MEAS] |
| Images | 1672 × 941 WebP, 82–208 KB each | [MEAS] |

Proposals:

- **One service is the core.** Massage Therapy is the product; the other five are add-ons. Open the carousel on Massage Therapy (it does) and, in the section sub-line, say so: *"Massage is where most men start. The rest is there when you want more."* [NEW]
- Five of six actions are "Request Callback", all going to the same contact page. That page is the only conversion path for five slides — **[VERIFY]** that a callback form exists there and that someone answers it.
- "FREE of Cost" on Meditation Lesson is capitalised inconsistently with the other tags; render as "Free of cost" unless it is a deliberate brand emphasis.
- Autoplay: none, keep it that way.

### 6.4 4c Pricing and coverage (merged) [NEW from BUILT]

The current page has two full sections (Pricing 881 px, Cities 824 px) that answer one visitor question. Merge into one block with two parts.

**Part 1 — Pricing** (copy [BUILT])

- H2 **Transparent pricing**; sub "We believe in clear, upfront pricing with no hidden charges."
- Card A (wide): "Delhi NCR · Mumbai · Bengaluru · Hyderabad · Ahmedabad · Pune · Lucknow" — Starting from **₹1,599/hr** + GST · doorstep male massage.
- Card B: "Kolkata" — Starting from **₹999/hr** + GST · doorstep male massage.
- Location helper: "Personalise pricing — Allow location access to highlight your city rate." Button "Check my city price".
- Note: "Default range shown above. Confirm your city while booking for the exact rate."

| Property | Value | Tag |
|---|---|---|
| Cards | grid `1.35fr 0.65fr`, gap 16 px, margin-top 48 px; wide card 826 × 276 at 1440; padding `clamp(24px,4vw,42px)`; stack to 1 column at ≤640, padding 24 px | [MEAS]/[BUILT] |
| Location bar | 1240 × 95 at 1440; ≤640 stacks, button 100 % wide | [MEAS]/[BUILT] |
| Geolocation | requested only after the click; 10 s timeout, `maximumAge` 60 s, low accuracy | [BUILT] |

Geolocation messages [BUILT] (these are the full error/empty-state set):

| State | Message |
|---|---|
| Not supported | Location is not available in this browser. Choose your city below. |
| Pending | Waiting for your browser’s location permission… |
| Granted | Location access is on. Choose your city below to see its starting rate. |
| Denied (1) | Location permission was denied. You can still choose your city below. |
| Unavailable (2) | Your location could not be detected. Choose your city below instead. |
| Timeout (3) | The location request timed out. Choose your city below instead. |

Honest observation: on success the code **does not use the coordinates** — it only tells the user to choose a city. The button's promise ("highlight your city rate") is not delivered. Either (a) remove the geolocation feature and replace it with a city `<select>` that highlights the matching price, or (b) map coordinates to the nearest served city client-side without sending them anywhere, then highlight that card. Option (a) is cheaper and avoids a permission prompt on a first visit. [NEW]

Copy tweak [NEW]: "Check my city price" → **"Show my city's price"**; the pending label "Checking location…" stays.

**Part 2 — Cities** (copy [BUILT])

- H2 **Massage at home in your city**; sub "Check local service areas, starting prices, and booking information." Text link "See booking options →".
- Ten rows: Kolkata ₹999; Mumbai, Delhi, Gurgaon, Noida, Bengaluru, Hyderabad, Ahmedabad, Pune, Lucknow ₹1,599. Row text: `From ₹X + GST / hour`; each links to `/male-to-male-massage-{slug}`.
- Disclaimer: "Appointments depend on your address and available therapist slots."

| Property | Value | Tag |
|---|---|---|
| List | 2 columns at 1440, 1240 × 340; 1 column ≤640 | [MEAS]/[BUILT] |
| Row | 596 × 68 at 1440; `min-height: 62px` ≤640; rate text 10 px at ≤640 | [MEAS]/[BUILT] |
| Height (current section) | 824 / 672 / 1,024 | [MEAS] |

Merged-block proposal [NEW]: put the city list directly under the price cards, remove the second H2, and keep one H2 **"What it costs, and where"**. Expected saving ≈ 300–350 px at 1440 and ≈ 500 px at 390.

**Accessibility:** the 10 px rate text on mobile is below any reasonable minimum. Use 12 px and let the row wrap.

### 6.5 Section 4 analytics

`value_pillar_view`, `service_next`, `service_prev`, `service_dot` (index), `service_cta_click` (service), `price_card_view`, `city_price_check_click`, `city_click` (city, placement: cities).

---

## 7. Section 5 — How it works

### 7.1 Job

Make the first booking feel like three small steps. After Section 4 the visitor knows *what* and *how much*; this section removes the fear of *effort*.

### 7.2 Copy [BUILT]

| Element | Copy |
|---|---|
| H2 | Book a massage<br>in **3 clicks.** (the phrase "3 clicks." is gold) |
| Link | See how it works → (`/how-it-works`) |
| Step 01 | **Select Therapist** — Choose from 300+ verified profiles. |
| Step 02 | **Schedule Timeslot** — Pick a time between 8 AM and 11 PM. |
| Step 03 | **Confirm Booking** — Relax. We will come to your doorstep. |

### 7.3 Proposed refinements [NEW]

- **Honesty about "3 clicks".** The FAQ says booking also needs "confirm your address" and "pay online or as prompted in the app". Keep the headline (it is the brand's own) but put the real detail in step 3: *"Confirm your address, pay, and relax. We come to your door."*
- Add an outcome line under the list: **"Most bookings take only a few minutes."** — already stated in the FAQ answer [BUILT elsewhere].
- Add a primary CTA after the steps: **Book a Massage →** [NEW]. The current section ends in a text link to another page, which leaves the visitor with no booking button at the moment of highest intent.
- Keep the `300+ verified profiles` number only if it is current [VERIFY].

### 7.4 Specs

| Property | Value | Tag |
|---|---|---|
| Section | `#how-it-works`, 608 (1440) / 455 (768) / 690 (390) | [MEAS] |
| Intro | H2 left, text link right; ≤640 stacked, align flex-start | [BUILT] |
| List | 3 columns, 1240 × 178 at 1440; each step 413 × 178 | [MEAS] |
| Step | `min-height: 178px`, padding `0 32px 20px 0`; steps after the first add `padding-left: 32px` and a 1 px `--line` left border; number Poppins 700 13 px gold with 24 px bottom margin; then H3, text, `.step__rule` | [MEAS]/[BUILT] |
| ≤640 | 1 column, step padding 20 px 0, bottom border 1 px `--line`, number margin-bottom 12 px, rule hidden | [BUILT] |
| Semantics | `<ol class="steps-list">`; do not also number visually in a way that duplicates the list marker for screen readers (the number is a decorative span) | [BUILT] |

### 7.5 Analytics

`how_it_works_view`, `how_it_works_link_click`, `how_cta_click`.

---

## 8. Section 6 — FAQ

### 8.1 Job

Remove the last objections. Questions are ordered by how much each one blocks a booking, not by company logic.

### 8.2 Order and copy

Current order [BUILT] vs proposed [NEW]:

| Proposed # | Question | Current # | Why here |
|---|---|---|---|
| 1 | Is the service private and safe? | 4 | Biggest fear first. |
| 2 | How are therapists verified? | 3 | Directly follows safety. |
| 3 | What does a session cost? | 6 | Second biggest blocker. |
| 4 | How does booking work? | 2 | Effort. |
| 5 | What is Yes Sir? | 1 | A visitor who has read this far knows already; keep for search and AI-answer extraction. |
| 6 | Which cities does Yes Sir serve? | 5 | |
| 7 | What is YesRoom? | 7 | |
| 8 | How can I contact Yes Sir support? | 8 | Last, leads into the CTA. |

Answer copy is [BUILT] and unchanged:

1. **Is the service private and safe?** — Yes. Bookings are discreet, therapist details are shared securely, and sessions follow hygiene and boundary guidelines. Support is available if you need help before or after a session.
2. **How are therapists verified?** — Therapists complete identity checks, training review, and service onboarding before they appear in Yes Sir. Profiles show experience and preferences so you can choose with confidence.
3. **What does a session cost?** — Doorstep sessions start from ₹999+GST per hour in Kolkata and from ₹1,599+GST per hour in other live cities. Final pricing depends on city, therapist, slot, and any add-ons.
4. **How does booking work?** — Choose a verified therapist, pick a timeslot between 8 AM and 11 PM, confirm your address, and pay online or as prompted in the app. Most bookings take only a few minutes to complete.
5. **What is Yes Sir?** — Yes Sir is a male-to-male home massage booking service in India. Men book verified male therapists for private wellness sessions at home, in a hotel, or in a YesRoom where available.
6. **Which cities does Yes Sir serve?** — Yes Sir currently serves Kolkata, Mumbai, Delhi, Gurgaon, Noida, Bengaluru, Hyderabad, Ahmedabad, Pune, and Lucknow. Open a city page for neighbourhood coverage and local starting prices.
7. **What is YesRoom?** — YesRoom is Yes Sir’s private-suite option in select cities. You book a hygienic room with an available male therapist when you prefer not to host the session at home.
8. **How can I contact Yes Sir support?** — Call +91 924 024 1690, email accounts@yes-sir.in, or use WhatsApp chat from the website. Support hours follow the booking window of 8 AM to 11 PM.

Consistency check on the copy: Q3 says "per hour" while the Cities rows say "/ hour" and the cards "/hr". Use "per hour" in prose and "/hr" only inside price cards.

Gaps worth adding (answers must come from the business) [VERIFY]:

- *What happens if I need to cancel?* → link to `/cancellation-refund-policy` (already in the footer).
- *What should I expect during a session?* (boundaries, what to prepare).
- *Do I need to be home alone / can I book for a hotel?* (the first FAQ already says hotel is possible).

### 8.3 Layout and specs

| Property | Value | Tag |
|---|---|---|
| Layout | 2 columns (heading left, list right) at ≥821; 1 column with 48 px gap ≤820, 32 px ≤640 | [BUILT] |
| Total | 642 px layout height at 1440 (first item open); section 887 / 950 / 980 | [MEAS] |
| Question button | 703 × 68 at 1440; Poppins 600 15 px; ≤640 min-height 64, 14 px | [MEAS]/[BUILT] |
| Answer | Poppins 400 14 px / 23.1 px, 598 px wide; ≤640 13 px | [MEAS]/[BUILT] |
| Behaviour | single-open accordion; first item open on load; `aria-expanded`, `aria-controls`, `hidden` on closed panels; `+` / `−` glyph is `aria-hidden` | [BUILT] |
| Heading | H2 **Frequently asked questions**; sub "Everything you need to know before your first booking." | [BUILT] |
| Keyboard | Enter/Space toggles (native `<button>`); optional Up/Down arrow navigation [NEW] | |

Proposed: open the **first** item by default (it is now the safety answer) — as built.

### 8.4 SEO "About" block (moved from `SeoSection`)

The 4-paragraph block "Male massage at home with Yes Sir" (875 px at 1440) is useful crawlable text but breaks the story in the middle of the page. Move it **below the FAQ list**, inside the same section, as a `<details>` that is **closed by default**:

```html
<details class="about-details">
  <summary>About Yes Sir — male massage at home</summary>
  …the four paragraphs, unchanged…
</details>
```

Content inside a closed `<details>` is still in the DOM and indexable. Text is [BUILT]; the four paragraphs cover: what Yes Sir is and the ten cities; verification, privacy and support; pricing from ₹999+GST, YesRoom and the 8 AM–11 PM window; and how to book. Saves ≈ 800 px at 1440.

Specs of the prose [BUILT]: 678 px wide, Poppins 400 15 / 27 px (1.8); ≤640: 13 px / 1.75, H2 margin-bottom 20 px.

### 8.5 Structured data [NEW]

Add `FAQPage` JSON-LD generated from the same `faqs` array so markup and visible text cannot diverge. Note: since 2023 Google shows FAQ rich results only for well-known government and health sites, so do not expect a visual search enhancement; the markup still helps other consumers and keeps content machine-readable.

### 8.6 Analytics

`faq_open` (question index and text), `faq_close`, `about_details_open`.

---

## 9. Section 7 — CTA

### 9.1 Job

Ask once, clearly, at the point of highest confidence. Give the primary action, then the human alternatives for the hesitant. This section consolidates three scattered blocks: the closing ask (new), the WhatsApp panel and the contact strip.

### 9.2 Structure [NEW]

```
#book
┌──────────────────────────────────────────────────────────────────────────────┐
│ eyebrow  Ready when you are                                                   │
│ H2  Your next hour is yours.   (League Spartan 700, ~72/1.0, centred)        │
│ sub A verified male therapist, at your door, from ₹999+GST.                   │
│ [ Book a Massage → ]  (gold, 270×58)                                          │
│ Get ₹100 OFF on your first booking!  [App Store] [Google Play]                │
├──────────────────────────────────────────────────────────────────────────────┤
│ Prefer to talk first?                                                          │
│ ┌──────────────────────────────────────────────┐  ┌──────────────────┐        │
│ │ Scan. Chat. Relax.  (WhatsApp panel, as built)│  │ QR 184×216       │        │
│ └──────────────────────────────────────────────┘  └──────────────────┘        │
│ ┌──────────────────────┐ ┌─────────────────────────────┐                      │
│ │ Call us +91 924 …    │ │ Write to us accounts@yes-…  │   (contact strip)    │
│ └──────────────────────┘ └─────────────────────────────┘                      │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 9.3 Copy

| Element | Copy | Tag |
|---|---|---|
| Eyebrow | Ready when you are | [NEW] |
| H2 | **Your next hour is yours.** | [NEW] |
| Sub | A verified male therapist, at your door, from ₹999+GST. | [NEW] (claims already published) |
| Primary button | Book a Massage | [BUILT label] |
| Offer | Get **₹100 OFF** on your first booking! | [BUILT footer copy] — **[VERIFY]** offer is live and has terms |
| Secondary heading | Prefer to talk first? | [NEW] |
| WhatsApp H2 | **Scan. Chat. Relax.** ("Relax." in gold) | [BUILT] |
| WhatsApp body | Scan this code with your phone camera to start a WhatsApp chat with Yes Sir. Ask a question, get support, or plan your next booking. | [BUILT] |
| WhatsApp button | Chat on WhatsApp → (outline, opens in a new tab with `rel="noreferrer"`) | [BUILT] |
| QR caption | Scan to chat | [BUILT] |
| Call card | Call us · **+91 924 024 1690** · Available 8 AM – 11 PM | [BUILT] |
| Mail card | Write to us · **accounts@yes-sir.in** · We reply within 60 minutes | [BUILT] — **[VERIFY]** the response-time promise; remove it if it cannot be kept. Also note the address is an `accounts@` mailbox, not support. |

Alternative H2 candidates (pick one that matches brand voice): "Book your first session." / "Yes, Sir. Book now." / "Relax. We'll come to you."

### 9.4 Specs

| Property | Value | Tag |
|---|---|---|
| Closing block | centred, max-width 760 px; H2 League Spartan 700 `clamp(2.15rem,6vw,4.5rem)`, line-height 1.0, −0.035em | [NEW] |
| Background | `--black` with a soft radial gold glow (`radial-gradient(60% 80% at 50% 0%, rgba(255,185,22,.12), transparent)`) | [NEW] |
| Primary button | 270 × 58, Poppins 700 15 px, radius as `.button--gold`; ≤640 `min(100%,320px)` × 54 | [MEAS]/[BUILT] |
| WhatsApp panel | 1240 × 399 at 1440; ≤640 stacks, padding 26 px 22 px, QR centred | [MEAS]/[BUILT] |
| QR card | 184 × 216 (image 300 × 300 JPEG + caption) | [MEAS] |
| Contact strip | 130 px (1440 / 768), 202 px (390); two link cards each with icon, small label, strong value, small helper, arrow | [MEAS]/[BUILT] |
| Height | ≈ 720 px at 1440 (was 644 + 130) | [NEW] |

### 9.5 Behaviour and states

- `tel:` and `mailto:` links as built.
- The QR is only useful on a second screen. **On touch devices hide the QR** and keep the WhatsApp button (`@media (hover: none) and (pointer: coarse)`), because nobody scans a code on the phone they are holding [NEW]. This saves ≈ 216 px on mobile.
- Sticky mobile booking bar [NEW]: after the hero leaves the viewport, show a 56 px bottom bar with **Book a Massage** and hide it when `#book` is in view, so there is always one tap to convert. Respect `env(safe-area-inset-bottom)`.

### 9.6 Analytics

`cta_primary_click` (placement: closing | hero | sticky | how), `whatsapp_click` (placement: panel | footer), `qr_view`, `call_click`, `email_click`, `offer_click`.

---

## 10. Section 8 — Footer

### 10.1 Structure [BUILT]

| Column | Content |
|---|---|
| Brand | Logo · "Verified male therapists for private massage at home across India." · Follow us (Instagram, LinkedIn) · Chat on WhatsApp → |
| Get the app | Store badges (compact) · **Get ₹100 OFF on your first booking!** · three trust badges (42 × 42) |
| We serve | 10 links: "Massage at home in {city}" |
| Quick links | How It Works · Cancellation & Refund Policy · Terms of Services · Privacy Policy |
| Company | About Us · Contact Us · Apply for Jobs |
| Bottom bar | © 2026 KVARYS International. All Rights Reserved. · Back to top ↑ |

### 10.2 Specs

| Property | Value | Tag |
|---|---|---|
| Height | 471 (1440) / 748 (768) / 1,122 (390) | [MEAS] |
| Main grid | 1240 × 348 at 1440, 4 columns (`1.1fr 0.95fr 1.15fr 0.9fr`, gap 44 px, 56 px bottom padding); ≤980: 2 columns, gap 42 px 32 px; ≤820: gap 38 px 28 px | [MEAS]/[BUILT] |
| Bottom bar | 1240 × 59, padding-block 20 px, 1 px top border; text `#95938F` 11 px | [MEAS]/[BUILT] |
| Links | Poppins 11 px / 1.5 muted, 9 px gap; hover gold | [BUILT] |
| Store links compact | min 166 × 43 | [BUILT] |
| Badges | 42 × 42, `object-fit: contain`, 7 px gap | [BUILT] |
| Section headings | `<h2>` for "Get the app", "We serve", "Quick links", "Company" (visually small) | [BUILT] |

### 10.3 Findings to fix

1. **Link text is 11 px.** Raise footer links and bottom-bar text to 13 px (links) and 12 px (legal). 11 px is below common legibility guidance and hard to hit as a tap target; also give each link `min-height: 32px` on touch.
2. **Footer headings are `<h2>`.** They sit outside `<main>` and are not sections of the story. Use `<h2>` with `class="footer-title"` only if they label navigation landmarks; otherwise use `<p>`/`<strong>` or `<nav aria-label="…">` groups.
3. **Instagram link — verify.** The footer links `instagram.com/yessirservices`, the handle you provided. When I opened it during the first analysis, it resolved to an unrelated business in Miami, and the original site's footer used the same link. Confirm the correct handle with the owner before launch **[VERIFY]**. LinkedIn (`/company/yes-sir-exclusively-for-men/`) is gated behind login and could not be checked.
4. **Repeated offer.** "₹100 OFF" now appears in the footer and in the new CTA. That is fine; keep the wording identical.
5. **Missing contact in the footer.** Phone and email are only in the contact strip. Add the phone number and email as plain links under the brand column for people who go straight to the footer.
6. **Three legal links go to the live site** (`/cancellation-refund-policy`, `/terms-of-service`, `/privacy-policy`). Fine for now; confirm they stay stable if the redesign replaces `yes-sir.in`.
7. **Entity name.** "© 2026 KVARYS International" is the legal entity [LIVE]. Keep, and consider a one-line company address if the business has one.

### 10.4 Analytics

`footer_link_click` (group, label), `social_click` (network), `back_to_top`.

---

## 11. Header (shared, not one of the 8 parts)

| Property | Value | Tag |
|---|---|---|
| Height | 76 px (≥821), 70 px (≤820) | [MEAS]/[BUILT] |
| Links | About Us · Book Massage · Book YesRoom · How It Works (`#how-it-works`) · Contact Us (`#contact`) · Blog; **Apply for Jobs** as a gold-outline button with chevron | [BUILT] |
| ≤820 | links collapse into a drawer: full-width panel, 12 px 18 px padding, `#080808` background, 1 px `--line` border, `0 18px 34px rgba(0,0,0,.4)` shadow; link rows 12 px padding with bottom borders; items 14 px | [BUILT] |
| Menu button | `aria-expanded`, `aria-controls="mobile-navigation"`, label toggles Open / Close | [BUILT] |
| Account shortcut | an arrow icon button linking to booking; hidden ≤820 | [BUILT] |

Proposals [NEW]:

- The nav has **six** links and a job-seeker button. For a conversion page, reduce to: **How it works · Pricing · Cities · FAQ**, plus a gold **Book a Massage** button; move About, Blog and Apply for Jobs to the footer (they are already there). If the business wants the existing links kept, at minimum make **Book a Massage** the gold button and demote "Apply for Jobs" to a text link.
- Update the in-page anchors: "Contact Us" should point at `#book`.
- The "Apply for Jobs" button competes with the booking action; job-seekers are a different audience.

---

## 12. Component and file architecture [NEW]

The redesign is one 877-line `src/App.tsx`. Split by the 8 parts so that the story is visible in the folder tree.

```
src/
  App.tsx                    // composes the 8 parts
  data/
    site.ts                  // site, URLs, phone, email, store URLs
    cities.ts                // [{ name, slug, price }]
    reviews.ts               // add isoDate field
    services.ts
    faqs.ts
    problems.ts              // NEW
    recognition.ts
  components/
    Icon.tsx   Button.tsx   StoreLinks.tsx   SectionHeading.tsx   Carousel.tsx
  sections/
    SiteHeader.tsx
    01-Hero.tsx
    02-SocialProof/ (Recognition.tsx, Trust.tsx, Reviews.tsx, index.tsx)
    03-Problem.tsx
    04-Solution/ (Pillars.tsx, Services.tsx, PricingCoverage.tsx, index.tsx)
    05-HowItWorks.tsx
    06-Faq.tsx
    07-FinalCta.tsx          // closing ask + WhatsApp + contact
    08-SiteFooter.tsx
  styles/
    tokens.css  base.css  sections/*.css
```

```tsx
function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <SocialProof />   {/* Recognition → Trust → Reviews */}
        <Problem />
        <Solution />      {/* Pillars → Services → PricingCoverage */}
        <HowItWorks />
        <Faq />           {/* list + collapsed About */}
        <FinalCta />      {/* closing ask → WhatsApp → contact */}
      </main>
      <SiteFooter />
    </>
  )
}
```

Implementation rules:

1. Keep all copy in `data/` so editing copy never touches layout code.
2. Keep one `Carousel` hook for Reviews and Services (same state, same aria pattern).
3. `Button` has `variant: 'gold' | 'outline' | 'ghost'` and always renders an `<a>` for links and `<button>` otherwise.
4. Keep `aria-labelledby` ids stable: `hero-title`, `trust-title`, `reviews-title`, `problem-title`, `solution-title`, `pricing-title`, `cities-title`, `services-title`, `steps-title`, `faq-title`, `cta-title`.
5. `App.css` is an unused Vite leftover — delete it.

### 12.1 Rendering

The site is a client-rendered SPA. A crawler that does not run JavaScript sees only the `<head>`; when I fetched the Vercel URL it returned only head metadata, no body content. That is a real SEO and sharing risk for a page whose job is acquisition. Pre-render at build time (a static pre-render plugin for Vite, or move to a framework with SSG such as the original's Next.js). Until then ensure the `<head>` carries `title`, `description`, canonical, Open Graph and Twitter tags.

---

## 13. Responsive behaviour summary

| Width | Changes [BUILT] |
|---|---|
| ≥981 | Full desktop. 4-column footer, 3-column steps and awards at 6. |
| ≤980 | Nav gap 12 px, smaller nav text and logo (128 px); trust two-column with 38 px gap; footer 2 columns; recognition 3 columns. |
| ≤820 | Container margin 18 px per side; header 70 px; nav becomes a drawer; hero 760 min-height; trust and FAQ collapse to 1 column with 48 px gap; gallery `min(100%,620px)`. |
| ≤640 | Body 14 px; section padding 68 px; H2 `clamp(2.15rem,10vw,3.2rem)`; hero 780 min-height; headings stack; steps and benefits 1 column; pricing 1 column; cities 1 column; recognition 2 columns; carousels adapt. |

New sections must follow the same breakpoints (980, 820, 640). Do not introduce new ones.

---

## 14. Accessibility checklist

| # | Requirement | Status |
|---|---|---|
| 1 | One `<h1>`; each section an `<h2>`; no skipped levels (H3 inside sections) | ✔ as built; footer `<h2>`s to review (10.3) |
| 2 | Landmarks: `header`, `nav`, `main`, `footer`; sections labelled | ✔ |
| 3 | Skip link to `#main` | ✘ add `<a class="skip-link" href="#main">Skip to content</a>` and `id="main"` [NEW] |
| 4 | Focus-visible on every control (2 px ring, ≥3:1 against its background) | ✘ verify; the 14 % hairline does not qualify |
| 5 | Touch targets ≥ 44 × 44 CSS px for primary controls | Buttons ✔ (54–58 px tall); footer links ✘; carousel dots to verify |
| 6 | Minimum text size | ✘ 10–11 px used in footer, city rates (mobile) and tags; raise to ≥ 12 px |
| 7 | Carousels: buttons with labels, dots with `aria-current`, no autoplay | ✔ |
| 8 | Accordion: `aria-expanded` + `aria-controls`, `hidden` panels | ✔ |
| 9 | Colour contrast for text ≥ 4.5:1 | ✔ for all text pairs in 2.4 |
| 10 | Text over the hero photo | Use the shade gradient; spot-check at the brightest part of the image on mobile |
| 11 | `prefers-reduced-motion` | ✔ a global rule already collapses transitions and animations to 0.01 ms; keep any new motion inside it |
| 12 | `lang="en-IN"` and `hreflang` not needed (single language) | ✘ change `en` → `en-IN` |
| 13 | Image alts | ✔ descriptive on all content images; decorative icons `aria-hidden` |
| 14 | Form-less page | No forms on this page; geolocation button announces results via `aria-live="polite"` ✔ |
| 15 | External links with `target="_blank"` | ✔ have `rel="noreferrer"`; add a visually hidden "(opens in a new tab)" |

---

## 15. Performance budget

| Asset | Now [MEAS] | Target |
|---|---|---|
| `hero.webp` | 6750 × 6750, 923 KB | ≤ 2400 w, ≤ 250 KB, `srcset` |
| `yes-sir-logo.png` | 3275 × 1424, 545 KB (displayed ≈ 128 px wide) | SVG, or 512 w PNG/WebP ≤ 30 KB |
| 6 award PNGs | 1200 × 1200, 92–235 KB each (≈ 910 KB total) | 400 × 400 WebP ≈ 10 KB each |
| 3 trust badges | 500 × 500 PNG, 115–154 KB each (shown at 42–66 px) | 160 × 160 WebP ≈ 6 KB; the first badge is used three times |
| 6 service images | 1672 × 941 (1448 × 1086 for fitness), 82–208 KB | AVIF/WebP ≤ 90 KB at 1400 w; lazy-load slides 2–6 |
| `whatsapp-qr.jpg` | 300 × 300, 28 KB | PNG or SVG, crisp edges (JPEG artifacts hurt QR scanning) |
| Fonts | League Spartan one latin woff2 (`font-weight: 600 800`), Poppins 400/500/600/700 | Preload League Spartan and Poppins 400/600 only; `font-display: swap` |

Targets for the page: LCP ≤ 2.5 s on a mid-range phone over 4G, CLS ≤ 0.1, INP ≤ 200 ms. Give every `<img>` explicit `width` and `height` (or `aspect-ratio`) to hold CLS at 0.

Font gaps [BUILT]: League Spartan is declared `600 800`, so **weight 900 would be synthesised** and is never used. Also the ₹ glyph is routed to Poppins' devanagari face via `unicode-range: U+20B9`; check that the rupee renders at the same weight in prices (it is served by a different file).

---

## 16. Analytics event schema

| Event | Params | Fires when |
|---|---|---|
| `cta_primary_click` | `placement` (hero, how, sticky, closing), `label` | Primary "Book a Massage" clicked |
| `store_click` | `store` (ios, android), `placement` | App badge clicked |
| `city_click` | `city`, `placement` (hero, cities, footer) | City link clicked |
| `city_price_check_click` | `result` (granted, denied, unavailable, timeout, unsupported) | Location helper used |
| `review_nav` | `direction`, `index` | Review prev/next/dot |
| `service_nav` | `direction`, `index`, `service` | Service prev/next/dot |
| `service_cta_click` | `service`, `action` | Service button |
| `faq_toggle` | `index`, `question`, `state` | Accordion opens or closes |
| `whatsapp_click` | `placement` | WhatsApp link clicked |
| `call_click` / `email_click` | `placement` | Contact link clicked |
| `section_view` | `section` (hero, social_proof, problem, solution, how, faq, cta, footer) | ≥ 50 % of section visible for ≥ 1 s |
| `scroll_depth` | `percent` (25, 50, 75, 100) | Page scroll thresholds |

Keep parameter values lowercase snake_case. Do not send the geolocation coordinates or any personal data. Track consent if the business uses marketing pixels.

---

## 17. Copy deck (single source of truth)

### 17.1 Voice

Confident, calm, plain. Short sentences. Second person. Uses "men", "verified", "private", never slang or innuendo. No exclamation marks except the ₹100 OFF offer, which is the business's own line. Numbers are exact and sourced.

### 17.2 Do and don't

| Do | Don't |
|---|---|
| "A verified male therapist at your door." | "Sensual", "happy ending" or anything suggestive. |
| "From ₹999+GST." | "Cheapest in India" or any unverifiable superlative. |
| "Private. Discreet." | "100 % guaranteed satisfaction" unless the policy says so. |
| Name the city. | Promise availability: slots depend on address and therapist ("Appointments depend on your address and available therapist slots."). |
| "Most bookings take only a few minutes." | "Instant booking" (not stated by the business). |

### 17.3 Microcopy

| Place | Copy |
|---|---|
| Primary CTA | Book a Massage |
| Secondary | See how it works · See booking options · See Profiles · Request Callback · Chat on WhatsApp |
| Nav toggle | Open navigation menu / Close navigation menu |
| Carousel | Previous review · Next review · Show review by {name} · Previous service · Next service · Show {service} |
| FAQ | (question text) with `+` / `−` |
| Location helper | see 6.4 |
| Skip link | Skip to content |
| Scroll cue | Scroll to discover more |
| 404 / error page | "This page isn’t available. Head back to the home page or chat with us on WhatsApp." [NEW] |

### 17.4 Claims register — every number on the page

| Claim | Where | Source | Status |
|---|---|---|---|
| 10 cities | Hero, FAQ, SEO | Original site | [LIVE] |
| From ₹999+GST (Kolkata) / ₹1,599+GST (nine other cities) | Hero, Pricing, Cities, FAQ | Original site | [LIVE] — confirm quarterly |
| 1,50,000+ men | Trust | Original site | [LIVE] — **[VERIFY]**, add "as of" date |
| 300+ verified profiles | How it works | Original site | [LIVE] — **[VERIFY]** |
| 60–90 min | Benefits, Services | Original site | [LIVE] |
| 8 AM – 11 PM | How it works, FAQ, Contact | Original site | [LIVE] |
| ₹100 OFF first booking | Footer, CTA | Original site | [LIVE] — **[VERIFY]** still active |
| "We reply within 60 minutes" | Contact | **Not found on the original site** | **[VERIFY]** or remove |
| 100 % privacy, LGBTQ friendly, Certified therapists | Badges | Original site (badge images) | [LIVE] — **[VERIFY]** what "certified" means before expanding it in text |
| Six awards / press logos | Recognition | Original site | [LIVE] — verify permissions to display logos |
| Review quotes (6) | Reviews | Public Google / Play Store | [LIVE] — verify with the business that quoting is allowed |

---

## 18. QA checklist (before launch)

**Content**
- [ ] Every item in the claims register (17.4) is confirmed or removed.
- [ ] No "2 days ago" style relative dates remain in source.
- [ ] Instagram handle confirmed (10.3).
- [ ] Phone, email and WhatsApp links tested on a phone.

**Layout** (test at 1440, 1280, 1024, 980, 820, 768, 640, 390, 360)
- [ ] No horizontal scroll at any width.
- [ ] Section heights within ±5 % of the table in 2.2 (or the new budgets in 1.4).
- [ ] H1 never wraps to a third line at 360 px (`clamp(3rem,13vw,4.5rem)`: 360 × 0.13 = 46.8 → floor 48 px).
- [ ] Hero CTA visible without scrolling on a 667-px-tall phone (hero floor is 780 px; verify the CTA sits above the fold).

**Interaction**
- [ ] Carousels: prev/next/dots work; first and last wrap.
- [ ] FAQ: single-open, keyboard operable.
- [ ] Location helper: all six states render.
- [ ] Sticky booking bar hides when `#book` is visible and never covers the footer.

**Accessibility** — run axe and a manual screen-reader pass; confirm every row of section 14.

**Performance** — Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 95.

**SEO** — title, description, canonical, OG image; `Organization` and `FAQPage` JSON-LD valid; pre-rendered HTML contains H1 and all H2s.

---

## 19. Build order

1. Extract `data/` and `components/` from `App.tsx` (no visual change).
2. Re-order the blocks to the 8-part order; merge Pricing + Cities; move Recognition up; collapse SEO prose.
3. Add Problem, Final CTA, hero chips and Pillars.
4. Fix the performance items in section 15.
5. Fix the accessibility items in section 14 and footer findings in 10.3.
6. Add pre-rendering, JSON-LD and analytics.
7. Run the QA checklist.

---

## 20. Open decisions for the owner

1. **Header navigation:** keep six links or reduce to the conversion set (11).
2. **Gold and white:** adopt the brand values (`#F9BA17`, `#FFFFFF`) or keep the redesign's (`#ffb916`, `#f8f7f4`). The difference is slight but should be one decision applied everywhere.
3. **Location helper:** remove, or make it work (6.4).
4. **Closing H2:** choose from the candidates in 9.3.
5. **Which claims stay** (17.4).
