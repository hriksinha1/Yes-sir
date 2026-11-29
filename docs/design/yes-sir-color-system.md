# Yes Sir — Colour Design System

**Version** 1.0 · **Scope** Main landing page redesign of `https://yes-sir.in/` · **Theme** Dark-only (black canvas, golden-yellow accent)
**Audit date** 29 Nov 2026 · **Measured at** 1920 × 858 viewport + full-page reference screenshot

---

## 0. How to read this document

Every value in this file carries one of four provenance tags so you know how much to trust it.

| Tag | Meaning |
|---|---|
| **[OBS]** | Read directly from the live site's computed styles or stylesheet (exact). |
| **[SAMP]** | Sampled from pixels of the reference screenshot (accurate to roughly ±2 per channel). |
| **[DER]** | Derived by me from an observed value using a stated rule (OKLCH scale, alpha compositing, WCAG maths). |
| **[EXT]** | Extension: a token the live site does not have but the redesign needs (status colours, etc.). |

All contrast ratios in this file were calculated with the WCAG 2.x relative-luminance formula, not estimated.

### Source limitations (please read)

- **yes-sir.in**: fully inspected (DOM, computed styles, stylesheet variables, hover rules, fonts).
- **LinkedIn** (`/company/yes-sir-exclusively-for-men/`): sits behind a login wall, so no brand content could be read. Nothing in this file is taken from it.
- **Instagram `@yessirservices`**: this is linked from the site footer and set as the site's social handle, **but the account is an unrelated Miami business** ("Yes Sir! | Cleaning • Repair • Landscaping", 193 followers, orange/yellow "Yes Sir!" logo, a different brand). It is **not** used as a source for anything here. Worth fixing on the live site: the wrong Instagram account is being linked from the footer.

---

## 1. Brand and business context (what the colours must say)

| Aspect | Finding |
|---|---|
| **Business** | Male-to-male, on-demand massage booking at home, in hotels, or in "YesRoom" private suites. App-first (iOS + Android) with web booking and WhatsApp support. Operated by KVARYS International; Dealroom lists HQ as Kolkata. |
| **Footprint** | 10 cities (Kolkata, Mumbai, Delhi, Bengaluru, Hyderabad, Pune, Lucknow, Gurgaon, Noida, Ahmedabad). |
| **Proof points** | 1,50,000+ men served · 300+ verified therapists · 60–90 min sessions · 8 AM–11 PM · ₹999+GST (Kolkata) / ₹1,599+GST (other cities) · DPIIT Startup India, Business Standard, ANI, EIILM, BBC mentions. |
| **Audience** | Urban Indian men, roughly 22–45, booking something private and sometimes sensitive, from a phone, often at night. |
| **Positioning** | "Elite Pampering for Men, by Men." Premium, confident, discreet, verified. |
| **Secondary funnels** | Therapist recruitment ("Apply for Jobs"), YesRoom, additional services carousel (6 slides, e.g. Fitness Training), city SEO pages. |

### Colour implications

1. **Black = discretion and premium.** The audience is booking something private; a dark, quiet canvas reads as discreet and luxurious, and it works well on phones at night.
2. **One warm gold-yellow = energy, trust and "the thing to tap".** The yellow is the only chromatic colour on the page. Everything clickable, rated, priced or emphasised uses it.
3. **No second brand hue.** There is no blue, red, or green anywhere in the live UI. The redesign must keep that restraint.

---

## 2. Colour principles

1. **Black canvas, one hero colour.** Backgrounds are black or near-black. Yellow is the single accent.
2. **Yellow means "act" or "look here".** CTAs, key words in headings, ratings, prices, links, active states. Never decorative wallpaper.
3. **Text on black is white, dimmed by opacity.** The site builds its whole text hierarchy from white at 45–90% alpha. Keep that system (Section 6).
4. **Depth comes from luminance steps and hairline borders, not drop shadows.** Cards are 1–4% lighter than the page and outlined with `white @ 10%`.
5. **Warmth is added by tinting with yellow, not by adding browns.** Gold moments (hover, active card, WhatsApp panel) are `primary @ 3–25%` over black.
6. **Black text on yellow, always.** White on the brand yellow is 1.74:1 and fails everywhere.
7. **Accessibility floor.** Body-size text must reach 4.5:1; the live site breaks this in a few places (Sections 12 and 16).

### Measured colour composition (reference screenshot, full page)

| Bucket | Share of pixels |
|---|---|
| Near-black (V < 10%) | **83.4%** |
| Dark neutral surfaces (cards, bands) | **6.5%** |
| Photography and mid-tones | 8.9% |
| White | 0.64% |
| **Brand yellow** | **0.60%** |

Yellow is tiny by area and enormous by impact. Treat it as a budget: **target ≤ 3% of any viewport** outside the hero photo. If a layout needs more yellow than that, a surface is probably doing a job a border should do.

---

## 3. Core palette

### 3.1 Brand and base tokens **[OBS]**

| Token | HEX | RGB | HSL | OKLCH | Role |
|---|---|---|---|---|---|
| `--color-primary` | **#F9BA17** | 249, 186, 23 | 43° 95% 53% | 0.825 0.166 83° | Brand yellow. Only chromatic colour. Declared in the live stylesheet. |
| `--color-black-primary` | **#000000** | 0, 0, 0 | 0° 0% 0% | 0 0 0 | Page canvas; text on yellow. Declared in the live stylesheet. |
| `--color-white-primary` | **#FFFFFF** | 255, 255, 255 | 0° 0% 100% | 1 0 | Primary text on dark; QR card background. Declared in the live stylesheet. |
| `--color-green-dark` | #115113 | 17, 81, 19 | 122° 65% 19% | 0.382 0.113 143° | **Declared but never rendered** on the current page. Treated as the redesign's success surface (Section 9.4). |

The live stylesheet exposes exactly these four custom properties. The yellow is hard-coded in places as `#F9BA17` and elsewhere through `var(--color-primary)`; the redesign should only ever use the variable.

### 3.2 Why this yellow works

`#F9BA17` is a saturated golden yellow at OKLCH hue 83°, between lemon (hue ~100°) and orange (hue ~60°). It reads warm and premium on black (12.06:1) and keeps enough lightness (L 0.825) to carry black text at 12.06:1. A lemon yellow would look cheap on black; a more orange one would lose the "gold" signal. Do not shift this hue.

---

## 4. Brand yellow scale **[DER]**

The live site only uses the 500 step. The redesign needs lighter and darker steps for hover, pressed, tints and light-surface use (e.g. email, print, OG images). The scale is built in OKLCH at a constant hue of 83° with 500 anchored exactly to `#F9BA17`.

| Step | HEX | OKLCH | Contrast on `#000` | Contrast on `#FFF` | Use |
|---|---|---|---|---|---|
| 50 | `#FFF9EE` | 0.984 0.016 83 | 20.04 | 1.05 | Light-surface tint (email, print) |
| 100 | `#FFF2D9` | 0.965 0.036 84 | 18.95 | 1.11 | Light-surface tint |
| 200 | `#FFE6B8` | 0.934 0.065 83 | 17.26 | 1.22 | Light-surface border |
| 300 | `#FFD688` | 0.894 0.107 83 | 15.23 | 1.38 | Gradient highlight |
| **400** | `#FFC856` | 0.861 0.143 83 | 13.65 | 1.54 | **Button hover** |
| **500** | **`#F9BA17`** | 0.825 0.166 83 | 12.06 | 1.74 | **Brand / default** |
| **600** | `#D29C13` | 0.725 0.145 83 | 8.51 | 2.47 | **Button pressed**, icon on light |
| 700 | `#A37808` | 0.600 0.121 83 | 5.25 | 4.00 | Large text on white only |
| 800 | `#7C5A02` | 0.490 0.100 83 | 3.32 | **6.32** | **Yellow text on white (AA)** |
| 900 | `#5C4308` | 0.400 0.078 83 | 2.26 | 9.29 | Dark-surface accent text |
| 950 | `#322405` | 0.270 0.050 84 | 1.39 | 15.11 | Deep gold surface |

**Rule:** on dark UI use 400 / 500 / 600 only. Steps 50–300 and 700–950 exist for non-dark contexts and illustrations.

### 4.1 Secondary gold: amber-600 **[OBS]**

`#E17100` (`oklch 0.667 0.169 53°`) appears **only** as the end stop of the brand gradient (Section 8, G3). It is not a standalone colour. Never use it for text, borders, or flat fills.

---

## 5. Neutral "Ink" scale **[OBS]**

The live site uses Tailwind's **zinc** neutrals (cool-leaning, hue ~286°) for surfaces and a few **gray** values (hue ~220°) for secondary text. The redesign consolidates them into one ink scale and keeps the originals as aliases.

| Token | HEX | RGB | OKLCH | On `#000` | On `#09090B` | Evidence on live site |
|---|---|---|---|---|---|---|
| `ink-0` / canvas | **#000000** | 0, 0, 0 | 0 0 0 | 1.00 | 1.06 | Page background (17 elements; most sections) |
| `ink-950` | **#09090B** | 9, 9, 11 | 0.141 0.004 286° | 1.06 | 1.00 | Cards, alternating section bands (4 elements + section bg) |
| `ink-925` (glass) | **#0D0D14** | 13, 13, 20 | 0.163 0.015 285° | 1.08 | 1.03 | Used at 60% alpha for frosted panels (8 elements) |
| `ink-900` | **#18181B** | 24, 24, 27 | 0.210 0.006 286° | 1.19 | 1.12 | Raised surfaces (3 elements) |
| `ink-850` | **#29292B** | 41, 41, 43 | 0.282 0.004 286° | 1.45 | 1.38 | Carousel control pill at 95% alpha |
| `ink-800` | **#27272A** | 39, 39, 42 | 0.274 0.005 286° | 1.41 | 1.34 | Centre stop of the divider gradient |
| `ink-700` | **#3F3F46** | 63, 63, 70 | 0.370 0.012 286° | 2.01 | 1.91 | Hover border at 60% alpha |
| `ink-600` | **#52525C** | 82, 82, 92 | 0.442 0.016 286° | 2.72 | 2.58 | Hover border at 60% alpha |
| `ink-500` | **#71717B** | 113, 113, 123 | 0.552 0.015 286° | **4.35** | 4.12 | Hover border (`zinc-500`). Fails AA for small text |
| `ink-400` | #9F9FA9 | 159, 159, 169 | 0.706 0.014 286° | 8.01 | 7.59 | Not on live page; added for completeness |
| `ink-300` | #D4D4D8 | 212, 212, 216 | 0.871 0.005 286° | 14.21 | 13.46 | Not on live page; added for completeness |
| `ink-100` | #F4F4F5 | 244, 244, 245 | — | 19.11 | 18.10 | Light-surface use only |

Aliases for the gray values the live site uses on some secondary text: `#6A7282` (gray-500, 12 text nodes, **4.34:1 on black: fails AA**), `#99A1AF` (gray-400, 2 nodes, 8.07:1), `#D1D5DC` (gray-300, 9 nodes, 14.26:1). In the redesign these collapse into the alpha-white text ramp (Section 6.1); do not carry `#6A7282` forward as text.

---

## 6. Opacity system

The live site's most distinctive technique is building hierarchy out of **white and yellow at fixed alphas** instead of many hex values. This keeps the palette tiny and lets photography or gradients show through glass panels. Keep it.

### 6.1 Text ramp: white alpha **[OBS]** (opaque equivalents **[DER]**)

Observed frequency is from the live DOM (text nodes).

| Token | Alpha | Opaque on `#000` | Contrast on `#000` | On `#09090B` | Live usage count | Use |
|---|---|---|---|---|---|---|
| `text-100` | 100% | #FFFFFF | 21.00 | 19.90 | 77 | Headings, key labels, nav |
| `text-90` | 90% | #E6E6E6 | 16.75 | 16.00 | 15 | Strong body, review text |
| `text-85` | 85% | #D9D9D9 | 14.84 | 14.25 | 9 | — merge into 80 |
| `text-80` | 80% | #CCCCCC | 13.08 | 12.62 | 30 | Body copy |
| `text-70` | 70% | #B2B2B2 | 9.96 | 9.73 | 24 | Supporting copy, descriptions |
| `text-65` | 65% | #A6A6A6 | 8.60 | 8.46 | 19 | — merge into 70 |
| `text-60` | 60% | #999999 | 7.37 | 7.31 | 4 | Captions, metadata |
| `text-50` | 50% | #808080 | 5.28 | 5.32 | 5 | **Lowest allowed alpha for text** |
| `text-45` | 45% | #737373 | **4.41** | 4.49 | 3 | **Fails AA. Do not use for text.** |

**Redesign ramp (collapsed to five steps):** `text-primary` 100% · `text-secondary` 80% · `text-tertiary` 70% · `text-muted` 60% · `text-subtle` 50%. The live site uses nine near-identical steps (45/50/55/60/65/70/80/85/90); 85 → 80 and 65 → 70 and 45/55 → 50/60 are visually indistinguishable and just add maintenance cost.

### 6.2 Border ramp **[OBS]**

| Token | Value | Opaque on `#000` | Live usage | Use |
|---|---|---|---|---|
| `border-faint` | white @ 5% | #0D0D0D | 4 | Dividers inside cards |
| `border-default` | white @ 10% | #1A1A1A | **36** | **Default card and input outline** |
| `border-strong` | white @ 15% | #262626 | 10 | Secondary buttons, store badges |
| `border-emphasis` | white @ 20% | #333333 | 3 | Focused-neutral, pill controls |
| `border-brand-soft` | primary @ 25% | #3E2E06 | 3 | Yellow-tinted cards (resting) |
| `border-brand` | primary @ 30% | #4B3807 | 6 | Highlighted cards, chips |
| `border-brand-strong` | primary @ 50% | #7C5D0C | 2+ | Hover and focus on cards |
| `border-brand-full` | primary @ 100% | #F9BA17 | 2 | Active / selected |

The live hover rules also step the border through 25/30/35/40/50/55/60/70/80% yellow. The redesign uses only **25 → 30 → 50 → 100**.

### 6.3 Fill tints **[OBS]**

| Token | Value | Over `#000` | Over `#09090B` | Live usage |
|---|---|---|---|---|
| `fill-subtle` | white @ 5% | #0D0D0D | #151517 | 15 elements |
| `fill-hover` | white @ 10% | #1A1A1A | #222223 | 11 elements |
| `fill-active` | white @ 20% | #333333 | #3A3A3C | 1 |
| `brand-fill-3` | primary @ 3% | #070601 | #100E0B | card gradient start |
| `brand-fill-10` | primary @ 10% | #191302 | #211B0C | 7 elements (icon wells, chips) |
| `brand-fill-20` | primary @ 20% | #322505 | #392C0D | hover fills |
| `brand-fill-25` | primary @ 25% | #3E2E06 | #45350E | **17 elements** (most-used yellow tint) |

---

## 7. Semantic tokens

Use these names in code. The raw tokens above are for building them.

### 7.1 Surfaces

| Semantic token | Resolves to | HEX | Used for |
|---|---|---|---|
| `bg-canvas` | ink-0 | `#000000` | Page and most sections |
| `bg-band` | ink-950 | `#09090B` | Alternating sections (city directory, FAQ wrapper) |
| `bg-card` | ink-950 | `#09090B` | Cards, FAQ rows, city tiles |
| `bg-card-raised` | ink-900 | `#18181B` | Raised/hovered cards |
| `bg-glass` | ink-925 @ 60% + `backdrop-blur` | `#0D0D14 / 60%` | Floating panels, chips over photos |
| `bg-control` | ink-850 @ 95% | `#29292B / 95%` | Carousel pill |
| `bg-brand` | primary | `#F9BA17` | Primary buttons, avatar discs, filled chips |
| `bg-brand-tint` | primary @ 10% | see 6.3 | Icon wells, tags |
| `bg-inverse` | white | `#FFFFFF` | QR code card only |
| `bg-overlay-photo` | gradient G6/G5 | — | Scrims over photography |

### 7.2 Text

| Semantic token | Resolves to | Use |
|---|---|---|
| `text-primary` | white 100% | Headings, nav, key values |
| `text-secondary` | white 80% | Body |
| `text-tertiary` | white 70% | Descriptions |
| `text-muted` | white 60% | Captions, timestamps ("2 days ago") |
| `text-subtle` | white 50% | Legal, footer fine print (minimum) |
| `text-brand` | primary `#F9BA17` | Highlighted heading word, links, prices, eyebrow labels, ratings |
| `text-on-brand` | black `#000000` | Any text on a yellow fill |
| `text-on-inverse` | black | Text on the white QR card |

### 7.3 Borders

`border-faint` · `border-default` · `border-strong` · `border-emphasis` · `border-brand-soft` · `border-brand` · `border-brand-strong` (values in 6.2).

### 7.4 Interactive states

| State | Primary button | Secondary / ghost button | Card | Link |
|---|---|---|---|---|
| Default | bg `#F9BA17`, text `#000` | bg white@5%, border white@15%, text white | bg `#09090B`, border white@10% | text `#F9BA17` |
| Hover **[DER]** | bg `#FFC856` | bg white@10%, border white@25% | border primary@50%, bg primary@10% over card | underline + `#FFC856` |
| Pressed **[DER]** | bg `#D29C13` | bg white@15% | border primary@100% | `#D29C13` |
| Focus-visible **[DER]** | 2px outline `#FFFFFF`, 2px offset `#000` + glow | same | 2px outline `#F9BA17` | 2px outline `#F9BA17` |
| Disabled **[DER]** | bg primary@40% (`#644A09` on black), text black@60% | opacity 40% | opacity 50% | white@50% |

**What was observed vs derived.** The live stylesheet confirms the *card-hover pattern* exactly: borders move to yellow at 25–80% and fills to yellow at 10–25% (`group-hover:border-[var(--color-primary)]/40`, `group-hover:bg-[var(--color-primary)]/20`, `hover:border-[#F9BA17]/30`, etc.). It also confirms a `group-focus-within` rule that sets border, fill and text to `var(--color-primary)`. The *primary-button* hover/pressed colours are not in the stylesheet, so they are derived from the yellow scale.

> **Focus ring note:** the live site's focus treatment is yellow-on-yellow for some controls, which is invisible on a yellow button. Use a **white** ring on yellow fills and a **yellow** ring on dark fills.

---

## 8. Gradients **[OBS]**

Exact gradients found in the live computed styles (12 of each of the first three, repeated across card instances).

| ID | Purpose | CSS (normalised to hex) |
|---|---|---|
| **G1** Hairline divider | Top edge of cards, section separators | `linear-gradient(to right, rgb(249 186 23 / 0.30) 0%, #27272A 50%, rgb(249 186 23 / 0.30) 100%)` |
| **G2** Card sheen | Review cards: warm glow in the top-left that dies to black | `linear-gradient(to bottom right, rgb(249 186 23 / 0.03) 0%, rgb(9 9 11 / 0.90) 50%, rgb(0 0 0 / 0.95) 100%)` |
| **G3** Brand gradient | Highlight words, thin accent strokes, premium fills | `linear-gradient(to bottom right, #F9BA17 0%, #E17100 100%)` |
| **G4** Accent line | Active-step underline, progress bar | `linear-gradient(to right, #F9BA17 0%, rgb(249 186 23 / 0.70) 50%, rgb(249 186 23 / 0.30) 100%)` |
| **G5** Hero scrim | Over the hero photograph | `linear-gradient(to bottom, rgb(0 0 0 / 0.70) 0%, rgb(0 0 0 / 0.55) 50%, rgb(0 0 0 / 0.80) 100%)` |
| **G6** Photo scrim | Over service-carousel imagery | `linear-gradient(to top, rgb(0 0 0 / 0.40) 0%, rgba(0 0 0 / 0) 50%, rgb(0 0 0 / 0.10) 100%)` |
| **G7** Edge fade (left/right) | Fades carousels into the canvas | `linear-gradient(to right, #000 0%, transparent 100%)` and mirrored |
| **G8** Bottom fade | Blends sections and photos into canvas | `linear-gradient(to top, #000 0%, transparent 100%)` |

**Awards band [SAMP]:** a vertical fade from `#202022` (top) to `#000000` (about 40% down). Recreate as `linear-gradient(to bottom, #202022 0%, #171719 15%, #000000 45%)`.

**Rules**
- G3 is the only place `#E17100` may appear. Use it on **one word per heading at most**, and only at display sizes (≥ 40px), because the amber end reads muddy at small sizes.
- Never put G3 behind text. It is for text *fill* and strokes.
- Don't invent new gradients. If a surface needs depth, use G2.

---

## 9. Glow, elevation and status

### 9.1 Elevation model

There are essentially **no drop shadows** on the live page (all computed shadows are transparent). Elevation is communicated by:

1. **Luminance step**: canvas `#000` → card `#09090B` → raised `#18181B`.
2. **Hairline border**: white @ 10%.
3. **Yellow glow** on primary actions only (below).

### 9.2 Yellow glow **[DER]** (visible on the "Request Callback" button and WhatsApp CTA in the screenshot)

| Token | Value |
|---|---|
| `glow-brand-sm` | `0 0 16px 0 rgb(249 186 23 / 0.30)` |
| `glow-brand-md` | `0 0 32px 0 rgb(249 186 23 / 0.35)` |
| `glow-brand-lg` | `0 8px 48px 0 rgb(249 186 23 / 0.40)` |
| `glow-ring-focus` | `0 0 0 2px #000, 0 0 0 4px #FFFFFF` (on yellow) / `0 0 0 2px #000, 0 0 0 4px #F9BA17` (on dark) |

Use `glow-brand-md` on the single primary CTA in view. Never on more than one element at a time.

### 9.3 Photography treatment

Photos are warm, low-key, and sit under scrim G5/G6. Never tint photos yellow; let the scrim and the yellow UI do that job. The live hero uses a 55–80% black scrim (G5) over the photograph. The resulting text contrast depends on the specific photo, so it has to be measured per image (see Section 12).

### 9.4 Status colours **[EXT]**

The live page has none (it never shows validation). The booking flow will. These are chosen to pass on black and to stay clearly distinct from the brand yellow.

| Status | Foreground | Contrast on `#000` | Tinted surface (fg @ 12% over `#09090B`) | Border |
|---|---|---|---|---|
| Success | `#4ADE80` | 12.05 | `#112319` | fg @ 30% |
| Success (solid) | text white on `#115113` (the site's own `--color-green-dark`) | 9.50 | — | — |
| Danger | `#F87171` | 7.59 | `#261517` | fg @ 30% |
| Info | `#60A5FA` | 8.26 | `#131C28` | fg @ 30% |
| Warning | `#F99C00` | 9.78 | `#261B0A` | fg @ 30% |

> **Warning vs brand:** `#F99C00` (hue 68°) is close to the brand yellow (hue 83°). Always pair warning with an icon and the word "Warning", never colour alone, and never show warning and a primary CTA side by side if you can avoid it.

Third-party marks keep their own colours and are not part of this system: Google "G", Google Play, App Store, WhatsApp. The "LGBTQ Friendly" badge uses a rainbow ring and should be kept as supplied artwork.

---

## 10. Section-by-section colour map

The landing page, in order, with exactly which tokens each section uses. Structure comes from the live DOM; colours from the live styles and the screenshot.

| # | Section | Background | Headline | Body | Accent usage | Notes |
|---|---|---|---|---|---|---|
| 1 | **Header / nav** | `bg-canvas` (transparent over hero) | — | Nav links `text-primary` 14px; active link `text-brand` + 1px underline | "Apply for Jobs" pill: `bg-brand` + `text-on-brand`; profile icon in `border-strong` circle | Sticky; add `bg-glass` once scrolled |
| 2 | **Hero** | Photo + G5 scrim over `#000` | `text-primary`, second line **"for Men,"** in `text-brand`, **"by Men."** in `text-secondary` | Sub-copy `text-secondary` | Eyebrow "YES SIR" `text-brand`; primary CTA `bg-brand` + `glow-brand-md`; store badges `bg-fill-subtle` + `border-strong` | Heading is the most important colour moment on the page |
| 3 | **Currently serving** | `bg-canvas` | "Currently Serving in" `text-primary`; **"10 Cities"** `text-brand` | City labels `text-primary` | City icons `text-brand` | |
| 4 | **Social proof stat** | `bg-canvas` | Stat number `text-primary` (the "+" in `text-brand`) | `text-secondary` | Uppercase "MEN HAVE TRUSTED YES SIR" `text-primary` | Counter animates; see typography doc for digit-jitter fix |
| 5 | **Reviews carousel** | `bg-canvas` | "Real reviews from our" `text-primary`; **"Clients"** `text-brand` | Review text `text-secondary`; meta `text-muted` | Avatar disc `bg-brand` + black initial; 5 stars `text-brand`; "Read on Google" link `text-brand` | Cards use G2 + `border-default`; edges fade with G7 |
| 6 | **Book in 3 clicks** | `bg-canvas` | "Book A Massage" `text-primary` (live state shows it dimmed mid-animation), **"in 3 Clicks"** `text-brand` | Step text `text-secondary` | Step numbers on `brand-fill-25` with `text-brand` | Reveal-on-scroll; final state must be full opacity |
| 7 | **Service highlights** | `bg-canvas` | — | `text-primary` | Icons `text-brand` in `brand-fill-10` wells | 60–90 min · 100% privacy · human support |
| 8 | **WhatsApp support** | `bg-card` panel + right panel `#15120C` (primary @ 5% over ink-950) with faint grid lines | "Scan. Chat." `text-primary`; **"Relax."** `text-brand` | `text-tertiary` | Pill label "WHATSAPP SUPPORT" on `brand-fill-10`, `border-brand`; QR on `bg-inverse` | Only white surface on the page |
| 9 | **Transparent pricing** | `bg-canvas`; cards `bg-card` + `border-default` | "Transparent" `text-primary`; **"Pricing"** `text-brand` | `text-tertiary` | Prices `text-brand`; Kolkata card gets `border-brand` | Live screenshot shows this mid-fade; don't reproduce the dimmed state |
| 10 | **City directory** | `bg-band` (`#09090B`/`#08080A`) | `text-primary` | `text-tertiary` | City names `text-brand`; tiles `bg-card` + `border-default` → hover `border-brand-strong` | 3-column grid of tiles |
| 11 | **Services carousel** | `bg-canvas`; slides are full-bleed photos + G6 | "Our" `text-primary`; **"Services"** `text-brand` | `text-tertiary` | Counter "04 / 06" `text-brand`; tag chips `bg-glass` + `border-strong`; CTA `bg-brand` + `glow-brand-md` | Control pill `bg-control` |
| 12 | **Long-form SEO** | `bg-canvas` | `text-primary` | `text-secondary` | Inline links `text-brand` underline | Keep contrast ≥ 7:1 here; long reading |
| 13 | **FAQ** | `bg-canvas`; rows `bg-card` + `border-default` | `text-primary` | Answers `text-secondary` | "+" icon `text-brand` | Open row: `border-brand-soft` |
| 14 | **Awards** | Fade `#202022 → #000` | "Awards" `text-secondary`, "& Recognitions" in G3 text gradient | — | Logos in their own colours on `bg-canvas`; or all-white monochrome for consistency | Live heading has a rendering glitch (see Section 16) |
| 15 | **Contact bar** | `bg-canvas` (sampled `#010101`) with `border-default` hairlines | — | `text-primary` | Icon wells `brand-fill-10` + `border-brand-soft`; tiny label `text-brand` | |
| 16 | **Footer** | `bg-canvas`, top hairline `border-default` | Column titles `text-brand` uppercase | Links `text-tertiary` → hover `text-primary` | "Chat on WhatsApp" `bg-brand`; social icons in `border-strong` circles; "₹100 OFF" amount `text-brand` | Copyright `text-subtle`; "KVARYS International" `text-brand` |
| 17 | **Floating chat widget** ("Yes-Bud") | `bg-brand` (solid yellow) card | Script text black | — | Close button `bg-black` + yellow ×; input `bg-black/80` + `text-primary` | Only large solid yellow area on the page; keep it small |

---

## 11. Component recipes

Copy these exactly.

| Component | Fill | Border | Text | Radius | Notes |
|---|---|---|---|---|---|
| **Primary button** | `#F9BA17` | none | `#000` | pill (9999px) | Height 64px for hero CTA (measured), 48px elsewhere; `glow-brand-md` on hero only |
| **Secondary button** | white @ 5% | white @ 15% | `#FFF` | pill | |
| **Store badge** | white @ 5% | white @ 15% | `#FFF`; micro-label white @ 70% | 12–16px | |
| **Ghost link** | none | none | `#F9BA17` | — | Underline on hover |
| **Nav pill ("Apply for Jobs")** | `#F9BA17` | none | `#000` | pill | |
| **Card (default)** | `#09090B` | white @ 10% | white 80–100% | 16px | Most-used radius on page (41 elements) |
| **Card (feature / large)** | `#09090B` + G2 | white @ 10% | | 24px | Reviews, pricing, WhatsApp panel (24–32px) |
| **Tile (city)** | `#09090B` | white @ 10% | `#F9BA17` title, white @ 60% sub | 12px | Radius 12 (25 elements) |
| **Chip / tag** | white @ 5% or primary @ 25% | white @ 15% or primary @ 30% | white 80% or `#F9BA17` | pill | |
| **FAQ row** | `#09090B` | white @ 10% → primary @ 30% open | white 100% | 16px | |
| **Avatar disc** | `#F9BA17` | none | `#000` | 50% | Reviewer initial |
| **Star rating** | — | — | `#F9BA17` | — | Fill only, no outline |
| **Input** | white @ 5% | white @ 15% → `#F9BA17` on focus | `#FFF`, placeholder white @ 50% | 12px | |
| **QR card** | `#FFFFFF` | none | `#000` | 24px | |
| **Divider** | G1 | — | — | — | 1px |

Radii observed on the live page: pill (81 uses), 16px (41), 12px (25), 24px (3), 8px (2), 28px (1), 32px (1).

---

## 12. Accessibility matrix (computed)

Pass thresholds: AA normal text 4.5, AA large text (≥ 24px, or ≥ 18.66px bold) 3.0, non-text UI 3.0, AAA 7.0.

| Foreground | Background | Ratio | AA text | AAA | Verdict |
|---|---|---|---|---|---|
| `#FFFFFF` | `#000000` | **21.00** | ✅ | ✅ | Default |
| `#FFFFFF` | `#18181B` | 17.72 | ✅ | ✅ | |
| `#F9BA17` | `#000000` | **12.06** | ✅ | ✅ | Yellow text on canvas |
| `#F9BA17` | `#09090B` | 11.43 | ✅ | ✅ | Yellow text on cards |
| `#F9BA17` | `#18181B` | 10.18 | ✅ | ✅ | |
| `#000000` | `#F9BA17` | **12.06** | ✅ | ✅ | **Button label** |
| `#000000` | `#FFC856` | 13.65 | ✅ | ✅ | Button hover |
| `#000000` | `#D29C13` | 8.51 | ✅ | ✅ | Button pressed |
| `#FFFFFF` | `#F9BA17` | **1.74** | ❌ | ❌ | **Never** |
| `#F9BA17` | `#FFFFFF` | **1.74** | ❌ | ❌ | **Never** |
| `#A37808` (primary-700) | `#FFFFFF` | 4.00 | ❌ (large only) | ❌ | Light UI, large text only |
| `#7C5A02` (primary-800) | `#FFFFFF` | 6.32 | ✅ | ❌ | **Yellow-ish text on white** |
| white @ 90% | `#000000` | 16.75 | ✅ | ✅ | |
| white @ 80% | `#000000` | 13.08 | ✅ | ✅ | |
| white @ 70% | `#000000` | 9.96 | ✅ | ✅ | |
| white @ 60% | `#000000` | 7.37 | ✅ | ✅ | |
| white @ 50% | `#000000` | 5.28 | ✅ | ❌ | Floor for text |
| white @ 45% | `#000000` | **4.41** | ❌ | ❌ | Live site uses this; fix |
| `#6A7282` | `#000000` | **4.34** | ❌ | ❌ | Live site uses this on 12 text nodes; fix |
| `#71717B` (ink-500) | `#000000` | 4.35 | ❌ | ❌ | Borders only |
| `#4ADE80` | `#000000` | 12.05 | ✅ | ✅ | Success |
| `#FFFFFF` | `#115113` | 9.50 | ✅ | ✅ | Solid success |
| `#F87171` | `#000000` | 7.59 | ✅ | ✅ | Danger |
| `#60A5FA` | `#000000` | 8.26 | ✅ | ✅ | Info |
| `#F99C00` | `#000000` | 9.78 | ✅ | ✅ | Warning |
| `#FFFFFF` | `#E17100` | 3.20 | ❌ (large only) | ❌ | Do not put white text on the gradient end |
| `#000000` | `#E17100` | 6.56 | ✅ | ❌ | |

**Non-text contrast (WCAG 1.4.11):** the default card border (white @ 10% on black = 1.20:1) is purely decorative because card content is separated by luminance and spacing too. Any border that *identifies* an interactive control (input, selected tab, checkbox) must reach 3:1: use white @ 40% (`#666666`, 3.66:1) or the yellow border.

**Photo text:** white text over photography must be tested against the *lightest* region of the image under the scrim, and each new photo needs its own check. Target ≥ 4.5:1 for body-size text and ≥ 3:1 for display text (≥ 24px). A 55% black layer (G5's darkest-lightest point) is not enough on its own for a bright photo; raise the scrim or crop away the bright area if the check fails. This document does not assert a pass for any specific hero photograph.

---

## 13. Rules

### Do
- Use `#000` as the canvas and `#09090B` for cards. Two surface colours cover almost everything.
- Use black text on yellow fills, every time.
- Highlight **one phrase per heading** in yellow (the live site does this consistently: "for Men,", "10 Cities", "Clients", "Pricing", "Services", "Relax.").
- Build text hierarchy with the five white-alpha steps.
- Keep yellow ≤ 3% of the viewport; make the single primary CTA the brightest thing in view.
- Move card borders to yellow on hover and focus, 25 → 50 → 100%.

### Don't
- Don't put white or grey text on yellow.
- Don't put yellow text on white or light grey.
- Don't use white below 50% alpha for text, or `#6A7282` / `#71717B` for text.
- Don't introduce a second chromatic brand colour (no teal, blue, purple, pink).
- Don't use the amber end (`#E17100`) outside G3, and don't set text in G3 below 40px.
- Don't use drop shadows for elevation. Use luminance and hairlines.
- Don't tint photography yellow.
- Don't let a section sit at partial opacity as its resting state (the live screenshot captures several sections mid-fade).
- Don't combine glow, gradient border *and* gradient fill on the same element.

---

## 14. Implementation

### 14.1 CSS custom properties (framework-agnostic)

```css
:root {
  /* ── Brand ─────────────────────────────── */
  --color-primary: #F9BA17;           /* existing token on live site */
  --color-primary-50:  #FFF9EE;
  --color-primary-100: #FFF2D9;
  --color-primary-200: #FFE6B8;
  --color-primary-300: #FFD688;
  --color-primary-400: #FFC856;       /* hover */
  --color-primary-500: #F9BA17;       /* default */
  --color-primary-600: #D29C13;       /* pressed */
  --color-primary-700: #A37808;
  --color-primary-800: #7C5A02;       /* yellow text on white */
  --color-primary-900: #5C4308;
  --color-primary-950: #322405;
  --color-amber-end:   #E17100;       /* gradient end stop only */

  /* ── Ink (neutrals) ─────────────────────── */
  --ink-0:   #000000;
  --ink-950: #09090B;
  --ink-925: #0D0D14;
  --ink-900: #18181B;
  --ink-850: #29292B;
  --ink-800: #27272A;
  --ink-700: #3F3F46;
  --ink-600: #52525C;
  --ink-500: #71717B;
  --ink-400: #9F9FA9;
  --ink-300: #D4D4D8;
  --ink-100: #F4F4F5;

  /* ── Existing live-site aliases (keep for migration) ── */
  --color-black-primary: #000000;
  --color-white-primary: #FFFFFF;
  --color-green-dark:    #115113;

  /* ── Semantic: surfaces ─────────────────── */
  --bg-canvas:       var(--ink-0);
  --bg-band:         var(--ink-950);
  --bg-card:         var(--ink-950);
  --bg-card-raised:  var(--ink-900);
  --bg-glass:        rgb(13 13 20 / 0.60);
  --bg-control:      rgb(41 41 43 / 0.95);
  --bg-brand:        var(--color-primary);
  --bg-brand-tint:   rgb(249 186 23 / 0.10);
  --bg-brand-tint-strong: rgb(249 186 23 / 0.25);
  --bg-inverse:      #FFFFFF;
  --fill-subtle:     rgb(255 255 255 / 0.05);
  --fill-hover:      rgb(255 255 255 / 0.10);
  --fill-active:     rgb(255 255 255 / 0.20);

  /* ── Semantic: text ─────────────────────── */
  --text-primary:    #FFFFFF;
  --text-secondary:  rgb(255 255 255 / 0.80);
  --text-tertiary:   rgb(255 255 255 / 0.70);
  --text-muted:      rgb(255 255 255 / 0.60);
  --text-subtle:     rgb(255 255 255 / 0.50);   /* floor */
  --text-brand:      var(--color-primary);
  --text-on-brand:   #000000;
  --text-on-inverse: #000000;

  /* ── Semantic: borders ──────────────────── */
  --border-faint:        rgb(255 255 255 / 0.05);
  --border-default:      rgb(255 255 255 / 0.10);
  --border-strong:       rgb(255 255 255 / 0.15);
  --border-emphasis:     rgb(255 255 255 / 0.20);
  --border-control:      rgb(255 255 255 / 0.40);   /* ≥3:1 for inputs */
  --border-brand-soft:   rgb(249 186 23 / 0.25);
  --border-brand:        rgb(249 186 23 / 0.30);
  --border-brand-strong: rgb(249 186 23 / 0.50);
  --border-brand-full:   var(--color-primary);

  /* ── Status (extension) ─────────────────── */
  --status-success: #4ADE80;  --status-success-bg: #112319;  --status-success-solid: #115113;
  --status-danger:  #F87171;  --status-danger-bg:  #261517;
  --status-info:    #60A5FA;  --status-info-bg:    #131C28;
  --status-warning: #F99C00;  --status-warning-bg: #261B0A;

  /* ── Gradients ──────────────────────────── */
  --g-divider: linear-gradient(to right, rgb(249 186 23 / .30) 0%, #27272A 50%, rgb(249 186 23 / .30) 100%);
  --g-card:    linear-gradient(to bottom right, rgb(249 186 23 / .03) 0%, rgb(9 9 11 / .90) 50%, rgb(0 0 0 / .95) 100%);
  --g-brand:   linear-gradient(to bottom right, #F9BA17 0%, #E17100 100%);
  --g-accent:  linear-gradient(to right, #F9BA17 0%, rgb(249 186 23 / .70) 50%, rgb(249 186 23 / .30) 100%);
  --g-scrim-hero:  linear-gradient(to bottom, rgb(0 0 0 / .70) 0%, rgb(0 0 0 / .55) 50%, rgb(0 0 0 / .80) 100%);
  --g-scrim-photo: linear-gradient(to top, rgb(0 0 0 / .40) 0%, rgb(0 0 0 / 0) 50%, rgb(0 0 0 / .10) 100%);
  --g-awards:  linear-gradient(to bottom, #202022 0%, #171719 15%, #000000 45%);

  /* ── Glow ───────────────────────────────── */
  --glow-brand-sm: 0 0 16px 0 rgb(249 186 23 / .30);
  --glow-brand-md: 0 0 32px 0 rgb(249 186 23 / .35);
  --glow-brand-lg: 0 8px 48px 0 rgb(249 186 23 / .40);
  --ring-on-brand: 0 0 0 2px #000, 0 0 0 4px #FFF;
  --ring-on-dark:  0 0 0 2px #000, 0 0 0 4px #F9BA17;

  color-scheme: dark;
}

html { background: var(--bg-canvas); color: var(--text-secondary); }
::selection { background: var(--color-primary); color: #000; }
```

### 14.2 Tailwind CSS v4 (`@theme`)

The live site already runs Tailwind v4 (it ships `color-mix(in oklab, …)` utilities and `--color-*` variables), so this drops straight in. `--color-primary` keeps its existing name so current `bg-[var(--color-primary)]/20` classes keep working.

```css
@import "tailwindcss";

@theme {
  --color-primary:      #F9BA17;
  --color-primary-50:   #FFF9EE;
  --color-primary-100:  #FFF2D9;
  --color-primary-200:  #FFE6B8;
  --color-primary-300:  #FFD688;
  --color-primary-400:  #FFC856;
  --color-primary-500:  #F9BA17;
  --color-primary-600:  #D29C13;
  --color-primary-700:  #A37808;
  --color-primary-800:  #7C5A02;
  --color-primary-900:  #5C4308;
  --color-primary-950:  #322405;

  --color-ink-0:   #000000;
  --color-ink-950: #09090B;
  --color-ink-925: #0D0D14;
  --color-ink-900: #18181B;
  --color-ink-850: #29292B;
  --color-ink-800: #27272A;
  --color-ink-700: #3F3F46;
  --color-ink-600: #52525C;
  --color-ink-500: #71717B;
  --color-ink-400: #9F9FA9;

  --color-success: #4ADE80;
  --color-danger:  #F87171;
  --color-info:    #60A5FA;
  --color-warning: #F99C00;

  --shadow-glow-sm: 0 0 16px 0 rgb(249 186 23 / .30);
  --shadow-glow-md: 0 0 32px 0 rgb(249 186 23 / .35);
  --shadow-glow-lg: 0 8px 48px 0 rgb(249 186 23 / .40);
}
```

Usage examples:

```html
<!-- Primary CTA -->
<a class="inline-flex h-16 items-center rounded-full bg-primary px-10 text-black shadow-glow-md
          transition hover:bg-primary-400 active:bg-primary-600
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">…</a>

<!-- Card -->
<div class="rounded-2xl border border-white/10 bg-ink-950 transition
            hover:border-primary/50 hover:bg-primary/10">…</div>

<!-- Two-tone heading -->
<h2 class="text-white">Real reviews from our <span class="text-primary">Clients</span></h2>

<!-- Body text on dark -->
<p class="text-white/80">…</p>
```

### 14.3 Tailwind CSS v3 (`tailwind.config.js`)

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#F9BA17',
          50:'#FFF9EE',100:'#FFF2D9',200:'#FFE6B8',300:'#FFD688',400:'#FFC856',
          500:'#F9BA17',600:'#D29C13',700:'#A37808',800:'#7C5A02',900:'#5C4308',950:'#322405',
        },
        ink: {
          0:'#000000',950:'#09090B',925:'#0D0D14',900:'#18181B',850:'#29292B',
          800:'#27272A',700:'#3F3F46',600:'#52525C',500:'#71717B',400:'#9F9FA9',
        },
        success:'#4ADE80', danger:'#F87171', info:'#60A5FA', warning:'#F99C00',
      },
      boxShadow: {
        'glow-sm':'0 0 16px 0 rgb(249 186 23 / .30)',
        'glow-md':'0 0 32px 0 rgb(249 186 23 / .35)',
        'glow-lg':'0 8px 48px 0 rgb(249 186 23 / .40)',
      },
      backgroundImage: {
        'brand-gradient':'linear-gradient(to bottom right,#F9BA17,#E17100)',
        'card-sheen':'linear-gradient(to bottom right, rgb(249 186 23/.03), rgb(9 9 11/.9) 50%, rgb(0 0 0/.95))',
      },
    },
  },
};
```

### 14.4 Design-token JSON (Tokens Studio / Style Dictionary, W3C-style)

```json
{
  "color": {
    "brand": {
      "primary": { "$type": "color", "$value": "#F9BA17" },
      "primary-hover": { "$type": "color", "$value": "#FFC856" },
      "primary-pressed": { "$type": "color", "$value": "#D29C13" },
      "amber-end": { "$type": "color", "$value": "#E17100" }
    },
    "bg": {
      "canvas": { "$type": "color", "$value": "#000000" },
      "card": { "$type": "color", "$value": "#09090B" },
      "card-raised": { "$type": "color", "$value": "#18181B" },
      "brand": { "$type": "color", "$value": "{color.brand.primary}" }
    },
    "text": {
      "primary": { "$type": "color", "$value": "#FFFFFF" },
      "secondary": { "$type": "color", "$value": "#FFFFFFCC" },
      "tertiary": { "$type": "color", "$value": "#FFFFFFB3" },
      "muted": { "$type": "color", "$value": "#FFFFFF99" },
      "subtle": { "$type": "color", "$value": "#FFFFFF80" },
      "brand": { "$type": "color", "$value": "{color.brand.primary}" },
      "on-brand": { "$type": "color", "$value": "#000000" }
    },
    "border": {
      "default": { "$type": "color", "$value": "#FFFFFF1A" },
      "strong": { "$type": "color", "$value": "#FFFFFF26" },
      "brand": { "$type": "color", "$value": "#F9BA174D" },
      "brand-strong": { "$type": "color", "$value": "#F9BA1780" }
    }
  }
}
```

(8-digit hex alpha: `CC` = 80%, `B3` = 70%, `99` = 60%, `80` = 50%, `1A` = 10%, `26` = 15%, `4D` = 30%.)

---

## 15. Figma setup

Create these **Color Styles / Variables** with the exact names below so developer handoff maps 1:1 to the CSS tokens.

| Collection | Variables |
|---|---|
| `Brand` | `primary/50` … `primary/950` (11) · `amber-end` |
| `Ink` | `ink/0`, `ink/950`, `ink/925`, `ink/900`, `ink/850`, `ink/800`, `ink/700`, `ink/600`, `ink/500`, `ink/400` |
| `Semantic / Surface` | `bg/canvas`, `bg/band`, `bg/card`, `bg/card-raised`, `bg/glass`, `bg/control`, `bg/brand`, `bg/brand-tint`, `bg/inverse` |
| `Semantic / Text` | `text/primary`, `secondary`, `tertiary`, `muted`, `subtle`, `brand`, `on-brand`, `on-inverse` |
| `Semantic / Border` | `border/faint`, `default`, `strong`, `emphasis`, `control`, `brand-soft`, `brand`, `brand-strong`, `brand-full` |
| `Status` | `success`, `danger`, `info`, `warning` (+ `-bg`) |
| `Gradient` (Paint styles) | `g/divider`, `g/card`, `g/brand`, `g/accent`, `g/scrim-hero`, `g/scrim-photo`, `g/awards` |
| `Effect` | `glow/sm`, `glow/md`, `glow/lg` |

Set the single mode to **Dark**. Define alpha tokens as the base colour at the stated opacity on the **fill**, not on the layer, so contrast checkers read the real colour.

---

## 16. Audit notes on the current live site

Findings worth fixing during the redesign, all verified in the live DOM or screenshot.

| # | Finding | Fix in redesign |
|---|---|---|
| 1 | Nine near-duplicate white alphas for text (45/50/55/60/65/70/80/85/90) | Collapse to five (Section 6.1) |
| 2 | `white @ 45%` text (4.41:1) and `#6A7282` text (4.34:1) fail AA | Floor at white @ 50% |
| 3 | Nine different yellow-alpha values for hover borders (25/30/35/40/50/55/60/70/80%) | Four steps: 25 / 30 / 50 / 100 |
| 4 | Yellow is authored two ways in the stylesheet (literal `#F9BA17` in some classes, `var(--color-primary)` in others) | Always use the variable |
| 5 | `--color-green-dark` is declared but never used | Reassigned to success surface, or delete |
| 6 | "Awards & Recognitions" heading renders with overlapping/clipped glyphs in the screenshot. The cause was not confirmed (it may be a screenshot-time animation artefact or a clipped gradient-text span) | Render any gradient text on a single `<span>` with `display:inline-block` and generous line-height; verify the final state in a real browser |
| 7 | Pricing section is visibly dimmed in the screenshot (likely a scroll-reveal start state captured mid-animation) | Ensure the final state is 100% opacity and that content is visible without JS |
| 8 | Footer links to `@yessirservices`, which is an unrelated Miami company | Replace with the real Yes Sir handle |
| 9 | Third-party badge artwork (App Store, Google Play) has its own greys | Keep as supplied; do not recolour |

---

## 17. QA checklist before hand-off

- [ ] Every text/background pair in the design is in the Section 12 matrix or has been checked.
- [ ] No white or grey text sits on a yellow fill.
- [ ] No text below 50% white alpha.
- [ ] Only one chromatic colour (yellow) appears in the UI chrome; status colours appear only in feedback states.
- [ ] G3 (`#E17100`) appears only inside the brand gradient, on text ≥ 40px.
- [ ] Yellow occupies ≤ 3% of any viewport outside the hero photo and floating widget.
- [ ] Exactly one element with `glow-brand-md` per viewport.
- [ ] All resting section opacities are 100%.
- [ ] Hover, pressed, focus-visible and disabled states exist for every interactive component.
- [ ] Focus rings are visible on both yellow and dark fills.
- [ ] `color-scheme: dark` is set so native controls and scrollbars match.
- [ ] Tokens in code match this file character-for-character.

---

*Method note: live values were read from the rendered page's computed styles at 1920 × 858 (colour usage counts are DOM element counts at that viewport), hover rules from the compiled Tailwind stylesheet, and surface colours from the supplied full-page screenshot. Derived values (yellow scale, alpha composites, status colours, glow) are labelled [DER] or [EXT] and were not observed on the live site.*
