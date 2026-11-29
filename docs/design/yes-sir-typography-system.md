# Yes Sir — Typography Design System

**Version** 1.0 · **Scope** Main landing page redesign of `https://yes-sir.in/`
**Primary font** League Spartan · **Secondary font** Poppins
**Audit date** 29 Nov 2026 · **Live values measured at** 1920 × 858 viewport

---

## 0. How to read this document

| Tag | Meaning |
|---|---|
| **[OBS]** | Read from the live site's computed styles or compiled Tailwind classes (exact). |
| **[MEAS]** | Measured from the actual League Spartan and Poppins font files (exact). |
| **[CAL]** | Calibrated by me for League Spartan using the [MEAS] numbers. These are design decisions, not things the live site does (the live site uses neither font for display). |

### Source limitations

- **yes-sir.in**: fully inspected (every text node's computed style, fonts loaded, Tailwind classes on headings).
- **LinkedIn**: behind a login wall; nothing used from it.
- **Instagram `@yessirservices`**: linked from the live footer, but the account is an **unrelated Miami cleaning/repair business**. Nothing used from it. (Worth fixing on the live site.)

---

## 1. Brand context → typographic needs

| Brand trait | Typographic consequence |
|---|---|
| **Elite, premium, confident** ("Elite Pampering for Men, by Men.") | Large, heavy, tightly set display type. Few words, big. |
| **Discreet, reassuring, verified** | Calm, highly legible body copy; no decorative faces. |
| **Masculine without cliché** | Geometric sans with a strong, slightly architectural personality. Avoid slab, script, grunge. |
| **App-first, used on phones, often at night** | Legible on small dark screens; heavy weights for scannability; no thin weights on black. |
| **Prices, stats and counters are proof points** (₹999, 1,50,000+, 300+, 60–90 min) | Numerals need to look good in the display face and the ₹ glyph must exist. Both fonts include ₹ [MEAS]. |
| **10 Indian cities, HQ Kolkata** | Plan for Hindi (Devanagari) and Bengali copy later; see Section 11.4. |

The existing logo lettering ("YES *Sir*, At Your Service") is a heavy brush-style wordmark paired with a script tagline. It is an image asset and is **not** part of this system; League Spartan is deliberately a cleaner, more architectural companion to it.

---

## 2. What the live site does today (audit) **[OBS]**

| Finding | Detail |
|---|---|
| **One family everywhere** | **Poppins** on all 302 text-bearing elements. The class `font-kanit` appears on some headings (e.g. "Real reviews from our Clients", "Our Services") but it **resolves to Poppins**; there is no Kanit font loaded. |
| **Loaded weights** | Poppins 400, 500, 600, 700, 800 (5 preloaded `.woff2` files). |
| **Requested but not loaded** | `font-weight: 900` (stat "1,50,000+", "Cities", "Awards & Recognitions", the "BOOK A MASSAGE" label) and `font-weight: 300` (the community line under the stat, footer description, a pricing footnote) are requested in CSS but **not loaded**; the browser substitutes the nearest loaded weight, 800 and 400. The design is therefore effectively Poppins 400–800. |
| **69 distinct type styles** | 69 unique combinations of size / weight / line-height / tracking / case on one page. That is the main thing a system should fix. |
| **Sizes** | 9, 10, 11, 12, 13, 14, 16, 18, 20, 24, 30, 36, 48, 60, 72, 86.4, 96px. |
| **Tracking is inconsistent** | Headings use `tracking-tight` (−0.025em: −1.8px at 72, −1.5px at 60, −1.2px at 48). The hero H1 uses `tracking-normal`. Uppercase labels use about a dozen different tracking values from 0.025em to 0.35em. |
| **Text smaller than 11px** | Six styles at 9–10px (store-badge micro-labels, review timestamps "months ago", "Beta", "Call us", "Scan to start"). Too small for comfortable reading on a phone. |
| **Line-heights** | Headings: 1.05 (H1), 1.0, 1.25. Body: 1.4, 1.5, 1.625, 1.75, 2.0. At least eight different values. |
| **Hero H1 detail** | 96px, weight 800, line-height 1.05; the second line ("for Men, by Men.") is a nested span at **0.9em (86.4px)**. "for Men," is yellow; "by Men." is dimmed white. |
| **Counter animation** | The reference screenshot shows the stat at "1,45,257 +" while the live page reads "1,50,000+", i.e. it counts up. With proportional digits that makes the layout jitter (Section 7.6). The live markup contains the final number twice, which suggests a width-reserving duplicate already exists; keep that idea. |
| **Glyph gaps** | Neither League Spartan nor Poppins has arrows (→ ↗), stars (★) or check marks (✓). The live site uses icons for these; keep doing so. |

### 2.1 Responsive recipe on the live H1 and H2s [OBS]

Tailwind classes taken from the compiled markup:

| Element | Classes | Rendered size by breakpoint |
|---|---|---|
| Hero H1 | `text-[42px] sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-normal` | 42 / 60 / 72 / **96** px (<640 / ≥640 / ≥768 / ≥1024) |
| Stat H2 | `text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight` | 48 / 60 / **72** |
| Section H2 (reviews, services) | `text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight` | 36 / 48 / **60** |
| Section H2 (pricing, WhatsApp) | `text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight` | 36 / 48 / **60** |
| Long-form H2 | `text-3xl font-bold tracking-tight md:text-5xl` | 30 / **48** |
| Card H3 | `text-2xl font-extrabold sm:text-3xl` | 24 / **30** |

Breakpoints are Tailwind defaults: sm 640, md 768, lg 1024, xl 1280. Content containers are max 1280 and 1024 wide; paragraph measures cap at 576 / 672 / 768 / 896px.

---

## 3. Pairing strategy: who does what

### 3.1 Roles

| | **League Spartan** (primary) | **Poppins** (secondary) |
|---|---|---|
| **Character** | Geometric, architectural, narrow, with a tall sturdy cap-height and a **small x-height**. Strong in capitals and big sizes. | Geometric, friendly, wide, **large x-height**. Strong in small sizes and running text. |
| **Role** | Brand voice: the thing people read first. | Utility voice: the thing people read most. |
| **Used for** | Display and headings · stats and prices · buttons · eyebrows/overlines · footer column titles · counters · badge labels | Body copy · navigation · reviews · FAQ questions and answers · card titles and descriptions · captions · legal · form fields · tooltips |
| **Weights** | 700 · 800 · 900 | 400 · 500 · 600 · 700 |
| **Case** | Sentence/title case at large sizes; **UPPERCASE** for buttons and labels | Sentence case only (never uppercase) |
| **Script coverage** | Latin only [MEAS] | Latin + Devanagari [MEAS] |

### 3.2 The decision rule (use this when unsure)

> **League Spartan is for uppercase labels and buttons, or display text at least 20px that is not running prose. Poppins is for mixed-case text below 20px and every running sentence, including large review quotes.**

**Why this rule exists [MEAS].** League Spartan's x-height is **0.41 em** versus Poppins's **0.55 em**. At 14px, League Spartan lowercase would have a 5.7px x-height; Poppins at the same size gives 7.7px. Mixed-case League Spartan below ~20px becomes hard to read on a small dark screen. In uppercase, x-height doesn't matter, and League Spartan's 0.66 em cap-height is excellent, which is why labels and buttons belong to it. Running sentences remain in Poppins at any size (D8).

### 3.3 What changes from the live site

| Live | Redesign |
|---|---|
| All text Poppins | Display, stats, prices, buttons, overlines in **League Spartan**; everything else stays **Poppins** |
| Poppins 800/900 for headlines | League Spartan 800/900 (real 900 is available; the live 900 never was) |
| Buttons mixed-case or uppercase Poppins 14–18px | **All buttons uppercase League Spartan** |
| Nav in Poppins 14/500 | **Unchanged**: Poppins 14/500 (mixed-case under 20px) |
| Poppins 300 | **Retired** (never loaded, too thin on black); body is 400 |
| 9–10px text | Floor raised to 11px (10px only inside official store-badge artwork) |

---

## 4. Font specifications

### 4.1 League Spartan **[MEAS]**

| Property | Value |
|---|---|
| Format | **Variable**, one `wght` axis, **100–900** |
| Licence | SIL Open Font License 1.1 (confirmed in the font's name table) |
| Units per em | 2000 |
| Ascender / descender (hhea & typo) | 1400 / −440 → **0.70 em / 0.22 em**, line-gap 0 |
| Content area | 0.92 em (so `line-height: normal` ≈ 0.92, which is very tight; always set an explicit line-height) |
| Cap height | 1320 → **0.660 em** |
| x-height | 821 → **0.4105 em** |
| Latin coverage | 220 of 224 glyphs in Latin-1 Supplement + Latin Extended-A; **₹ (U+20B9) present** |
| Missing glyphs | → ↗ ★ ✓ (use SVG icons) |
| OpenType (Latin) | `kern`, `liga`, `calt`, `case`, `ccmp`, `frac`, `ordn`, `sups`, `ss01`, `ss02`, `aalt`, `locl` |
| Not available | Tabular figures (`tnum`), oldstyle figures. Digits are proportional |
| Scripts | Latin only |
| Weights used here | **700, 800, 900** (never ≤ 600) |

### 4.2 Poppins **[MEAS]**

| Property | Value |
|---|---|
| Format | **Static** fonts, one file per weight |
| Licence | SIL Open Font License 1.1 |
| Units per em | 1000 |
| Ascender / descender / line-gap | 1050 / −350 / 100 → **1.05 / 0.35 / 0.10 em** |
| Cap height | 698 (Regular) → **0.698 em**; 709 (ExtraBold) |
| x-height | 548 (Regular) → **0.548 em**; 561 (ExtraBold) |
| Coverage | Latin (203 of 224 glyphs in Latin-1 Supplement + Latin Ext-A), **Devanagari (94 of 128)**, **Bengali: none (0 of 128)**; ₹ present |
| Missing glyphs | → ↗ ★ ✓ |
| Weights used here | **400, 500, 600, 700** |

### 4.3 Cross-font calibration **[MEAS]**

How League Spartan sets compared with Poppins at the same font-size (advance widths, no kerning, so treat as ±2%):

| Sample (from the live page) | LS 400 / Poppins 400 | LS 600 / Poppins 600 | LS 800 / Poppins 800 | LS 900 / Poppins 900 |
|---|---|---|---|---|
| "Elite Pampering" | 0.833 | 0.847 | **0.869** | 0.876 |
| "for Men, by Men." | 0.865 | 0.880 | **0.907** | 0.916 |
| "Real reviews from our Clients" | 0.830 | 0.849 | 0.876 | 0.885 |
| "BOOK A MASSAGE" (uppercase) | 0.904 | 0.917 | 0.946 | **0.956** |
| Body sentence | 0.824 | 0.843 | 0.871 | 0.881 |

Average lowercase advance: League Spartan 0.46–0.52 em, Poppins 0.56–0.62 em.

**Size-matching ratios between the two fonts [MEAS]:**

| Match on | Multiply Poppins size by | Use when |
|---|---|---|
| **Cap-height** | **×1.058** | Headings and uppercase labels (**this is what the scale in Section 5 uses**) |
| **Width** (800 weight, uppercase) | ×1.06 | Uppercase buttons keep the same footprint |
| **Width** (800 weight, mixed case) | ×1.15 | If you want the same line length as the old Poppins headline |
| **x-height** | ×1.335 | Only when League Spartan lowercase must sit inline beside Poppins lowercase (rare) |

**The calibration used in this system** [CAL]: live display sizes × 1.058, rounded to even numbers: 96→**104**, 72→**80**, 60→**64**, 48→**52**, 36→**40**, 30→**32**, 24→**26**, 20→**22**. Result: the hero headline "Elite Pampering" is about 741px wide at 104px versus 786px today at 96px; same visual weight and presence, slightly more compact, so it will not wrap earlier than today.

### 4.4 Vertical alignment of uppercase League Spartan **[MEAS]**

Because League Spartan has ascender 0.70 and descender 0.22, the **centre of its capitals sits 0.09 em above the geometric centre of the line box** at any line-height. Poppins caps are centred to within 0.001 em. So uppercase buttons and labels in League Spartan look **slightly high** inside a symmetric button.

| Size | Visible offset | Compensation |
|---|---|---|
| 20px (button-lg) | 1.8 px | `padding-top: 0.18em` on a fixed-height flex button (shifts text down 0.09em) |
| 16px | 1.4 px | same rule |
| 14px | 1.3 px | same rule |
| 12px | 1.1 px | same rule |

Equivalent modern CSS: `text-box: trim-both cap alphabetic` (where supported) removes the effect entirely. Use the padding rule as the baseline.

Mixed-case League Spartan (x-height centre ≈ 0.535 em of a 1.0 line) needs no compensation.

---

## 5. Type scale

### 5.1 Breakpoints

| Name | Range | Notes |
|---|---|---|
| **base** | < 640px | Phone |
| **sm** | ≥ 640px | Large phone / small tablet |
| **md** | ≥ 768px | Tablet |
| **lg** | ≥ 1024px | Desktop (design target 1440) |

These are the live site's own breakpoints, so the redesign slots into the existing layout logic.

### 5.2 League Spartan: display and headings [CAL]

| Token | base | sm | md | lg | Weight | Line-height | Tracking | Replaces live style |
|---|---|---|---|---|---|---|---|---|
| `display-1` | 44 | 64 | 80 | **104** | 800 | 1.00 | −0.02em | Hero H1 (42/60/72/96) |
| `display-2` | 52 | 52 | 64 | **80** | 800 (stat numerals 900) | 1.00 | −0.02em | Stat 72/900, "Book A Massage in 3 Clicks" 72/800, "Yes Room" 72/700 |
| `title-1` | 40 | 40 | 52 | **64** | 800 | 1.05 | −0.02em | Section H2 60/700–900 ("Real reviews…", "Transparent Pricing", "Awards…") |
| `title-2` | 32 | 40 | 40 | **52** | 800 | 1.10 | −0.015em | H2 48/700–800 ("Scan. Chat. Relax.", "Male massage at home…") and "10 Cities" 36/900 |
| `title-3` | 26 | 32 | 32 | **32** | 700 | 1.15 | −0.01em | H3 30/700–800 ("Allow location access…", "Cities we serve") |
| `title-4` | 22 | 22 | 26 | **26** | 700 | 1.20 | −0.005em | 24/600–900 ("Currently Serving in", step titles, "Select Therapist") |
| `title-5` | 20 | 20 | 22 | **22** | 700 | 1.25 | 0 | 20/700 (counter "04 / 06", small headings) |

**Pixel reference** (rounded to whole pixels; in CSS use the unitless ratios):

| Token | Size px (base/sm/md/lg) | Line-height px | Tracking px |
|---|---|---|---|
| `display-1` | 44 / 64 / 80 / 104 | 44 / 64 / 80 / 104 | −0.88 / −1.28 / −1.60 / −2.08 |
| `display-2` | 52 / 52 / 64 / 80 | 52 / 52 / 64 / 80 | −1.04 / −1.04 / −1.28 / −1.60 |
| `title-1` | 40 / 40 / 52 / 64 | 42 / 42 / 55 / 67 | −0.80 / −0.80 / −1.04 / −1.28 |
| `title-2` | 32 / 40 / 40 / 52 | 35 / 44 / 44 / 57 | −0.48 / −0.60 / −0.60 / −0.78 |
| `title-3` | 26 / 32 / 32 / 32 | 30 / 37 / 37 / 37 | −0.26 / −0.32 / −0.32 / −0.32 |
| `title-4` | 22 / 22 / 26 / 26 | 26 / 26 / 31 / 31 | −0.11 / −0.11 / −0.13 / −0.13 |
| `title-5` | 20 / 20 / 22 / 22 | 25 / 25 / 28 / 28 | 0 |

Line-heights are tight (1.0–1.25) because League Spartan's natural content area is only 0.92 em; at 1.0 the lines of a two-line display headline still clear each other (about 0.1 em between a descender and the next ascender).

**Fluid alternative.** If you prefer fluid scaling over stepped breakpoints, these `clamp()` values interpolate between 375px and 1440px viewport width and reach the same desktop maxima:

| Token | `clamp()` |
|---|---|
| `display-1` | `clamp(2.75rem, 1.4296rem + 5.634vw, 6.5rem)` |
| `display-2` | `clamp(3.25rem, 2.6338rem + 2.629vw, 5rem)` |
| `title-1` | `clamp(2.5rem, 1.9718rem + 2.254vw, 4rem)` |
| `title-2` | `clamp(2rem, 1.5599rem + 1.878vw, 3.25rem)` |
| `title-3` | `clamp(1.625rem, 1.4930rem + 0.563vw, 2rem)` |
| `title-4` | `clamp(1.375rem, 1.2870rem + 0.376vw, 1.625rem)` |

The stepped table above is the **primary spec** (it matches how the live page is built and gives exact design-file values); the fluid version is an optional implementation.

### 5.3 League Spartan: labels, buttons and overlines [CAL]

Always UPPERCASE. These are the tokens that most change the page's character versus today.

| Token | Size | Weight | Line-height | Tracking | Replaces live style |
|---|---|---|---|---|---|
| `button-lg` | 20 | 800 | 28 | +0.02em | 18/900 uppercase "BOOK A MASSAGE", 18/700 "REQUEST CALLBACK" |
| `button-md` | 16 | 800 | 24 | +0.03em | 16/700 store labels, WhatsApp CTA, 14/700 "Apply as Massage Therapist" |
| `button-sm` | 14 | 800 | 20 | +0.06em | 14/600 "Apply for Jobs" pill (now uppercase), 12/700 "CHAT" |
| `overline-lg` | 14 | 800 | 20 | +0.32em | 14/700/0.35em hero eyebrow "YES SIR" |
| `overline` | 12 | 800 | 16 | +0.20em | 12/700/0.18em "WHATSAPP SUPPORT", "SCAN TO CHAT"; 14/600/0.18em "PERSONALISE PRICING" |
| `overline-sm` | 11 | 700 | 16 | +0.24em | 11/700/0.30em "FOLLOW US"; 10/900/0.30em "CALL US" |
| `footer-title` | 14 | 800 | 20 | +0.08em | 14/700/0.025em "WE SERVE", "QUICK LINKS", "COMPANY" |
| `label-lg` | 24 | 800 | 32 | +0.02em | 24/900 uppercase (city/step labels) |
| `label-md` | 20 | 800 | 28 | +0.02em | 20/700 uppercase "SEE HOW IT WORKS" |

Add `font-feature-settings: "case" 1;` to all of these so punctuation, hyphens and "@" sit at capital height.

### 5.4 Poppins: body and UI [CAL for consolidation, sizes from OBS]

| Token | Size | Weight | Line-height | Tracking | Replaces live style |
|---|---|---|---|---|---|
| `lead` | 18 (16 on base) | 400 | 1.625 (29.25px) | 0 | 18/400/29.25 hero sub-copy; 18/300 (retired weight) |
| `body-lg` | 18 | 400 | 28px | 0 | 18/400/28 "Scan this code…"; 18/400/32 SEO intro |
| `body` | 16 | 400 | 28px | 0 | 16/400/28 long-form article text |
| `body-ui` | 16 | 400 | 24px | 0 | 16/400/24 and 16/400/26 (pricing sub-copy) |
| `body-strong` | 16 | 600 | 24px | 0 | 16/600/24 city-tile titles, "OFF" |
| `body-sm` | 14 | 400 | 20px | 0 | 14/400/20, 14/400/24 |
| `body-sm-relaxed` | 14 | 400 | 24px | 0 | 14/400/28 "New to Yes Sir?…"; 14/300/22.75 footer copy |
| `nav` | 14 | 500 | 20px | 0 | 14/500/20 header links |
| `review` | 18 | 500 | 29px (1.625) | 0 | 18/500/29.25 review quote |
| `review-name` | 16 | 500 | 24px | 0 | 16/500/24 "Nicholas K…" |
| `link-sm` | 14 | 600 | 20px | 0 | 13/600/19.5 "Read on Google" (13 → 14) |
| `caption` | 12 | 400 | 16px | 0 | 12/300/16 "Default range shown…"; 10/400/15 "months ago" (10 → 12) |
| `caption-strong` | 12 | 600 | 16px | 0 | tags and chips |
| `micro` | 11 | 500 | 16px | +0.025em | 11/400–500/16.5 copyright, availability (floor) |
| `faq-q` | 18 (16 on base) | 600 | 28px (24 on base) | 0 | FAQ question rows |

### 5.5 Consolidation summary

| Before | After |
|---|---|
| 69 distinct styles | **7 display + 9 label + 15 body = 31 tokens** |
| 17 font sizes (9, 10, 11, 12, 13, 14, 16, 18, 20, 24, 30, 36, 48, 60, 72, 86.4, 96) | 16 sizes on a regular ladder: 11, 12, 14, 16, 18, 20, 22, 24, 26, 32, 40, 44, 52, 64, 80, 104. The count barely drops; what changes is that there are no more 9/10/13px or fractional sizes, and every size is tied to a role |
| About a dozen uppercase tracking values | 7 (0.02, 0.03, 0.06, 0.08, 0.20, 0.24, 0.32 em) |
| At least 8 body line-heights | 5 (1.625, 28px, 24px, 20px, 16px) |

---

## 6. Complete mapping: every live style → new token

The 69 unique styles found in the live DOM, grouped. `[sample]` is the text that carries the style. Sizes in px.

| Live style (size / weight / line-height / tracking / case) | Sample | → New token |
|---|---|---|
| 96 / 800 / 100.8 / normal | Hero H1 "Elite Pampering…" | `display-1` |
| 86.4 / 800 / 90.72 / normal | H1 second line (0.9em) | `display-1` at **0.9em** |
| 72 / 900 / 72 / −1.8 | Stat "1,50,000+" | `display-2` (weight 900) |
| 72 / 800 / 90 / −1.8 | "Book A Massage in 3 Clicks" | `display-2` |
| 72 / 700 / 68.4 / −1.8 | "Yes Room" H3 | `display-2` |
| 60 / 700 / 60 / −1.5 | "Real reviews from our Clients" | `title-1` |
| 60 / 800 / 75 / −1.5 | "Transparent Pricing" | `title-1` |
| 60 / 900 / 75 / normal | "Awards & Recognitions" | `title-1` |
| 48 / 800 / 60 / −1.2 | "Scan. Chat. Relax." | `title-2` |
| 48 / 700 / 48 / −1.2 | "Yes Sir massage at home, in your city" | `title-2` |
| 48 / 700 / 48 / −1.8 | "For Massage" | `title-2` |
| 48 / 800 / 48 / −1.2 | "Male massage at home with Yes Sir" | `title-2` |
| 36 / 900 / 40 / normal | "10 Cities" (yellow span) | `title-2` |
| 36 / 700 / 40 / +1.8 / UPPER | "MEN HAVE TRUSTED YES SIR" | `title-3` set uppercase with +0.05em tracking (League Spartan 700) |
| 30 / 800 / 36 | "Allow location access…" | `title-3` |
| 30 / 700 / 36 | "Cities we serve" | `title-3` |
| 24 / 600 / 32 | "Currently Serving in" | `title-4` |
| 24 / 900 / 32 / UPPER | City / step labels | `label-lg` |
| 24 / 700 / 32 | "Select Therapist" (step titles) | `title-4` |
| 24 / 700 / 32 / UPPER | Uppercase step labels | `label-lg` |
| 24 / 900 / 32 / −0.6 | Price figures | `title-4` (weight 800) |
| 20 / 700 / 28 / lowercase transform | Small label spans (e.g. "Delhi"); the live CSS applies `text-transform: lowercase` | Poppins 600 at 18 (`body-strong` scaled up), normal sentence case |
| 20 / 700 / 28 / UPPER | "SEE HOW IT WORKS" | `label-md` |
| 20 / 700 / 28 / −0.5 | "accounts@yes-sir.in" | `body-lg`, weight 600 (Poppins) |
| 18 / 400 / 29.25 | Hero sub-copy | `lead` |
| 18 / 900 / 28 / UPPER | "BOOK A MASSAGE" | `button-lg` |
| 18 / 300 / 29.25 | "A growing community…" | `lead` (weight 400) |
| 18 / 700 / 28 | Avatar initial | League Spartan 800, 18px, in the disc |
| 18 / 500 / 29.25 | Review quote | `review` |
| 18 / 400 / 28 | "Scan this code…" | `body-lg` |
| 18 / 400 / 32 | SEO intro | `body-lg` |
| 18 / 700 / 28 / UPPER | "REQUEST CALLBACK" | `button-lg` |
| 16 / 400 / 24 | Generic UI text | `body-ui` |
| 16 / 500 / 24 | Reviewer name | `review-name` |
| 16 / 400 / 22 | Sub-copy | `body-ui` |
| 16 / 400 / 26 | "We believe in clear, upfront pricing…" | `body-ui` |
| 16 / 700 / 24 | "/hr" | `body-strong` |
| 16 / 600 / 24 | "Massage at home in…" tile title | `body-strong` |
| 16 / 400 / 28 | Long-form paragraphs | `body` |
| 16 / 700 / 24 / +0.4 | "Google Play" badge label | `button-md` |
| 16 / 500 / 24 / +0.4 | "Get ₹100 OFF on…" | `body-ui` weight 500 |
| 16 / 600 / 24 / +0.4 | "₹100 OFF" | `body-strong` |
| 14 / 500 / 20 | Nav link "Home" | `nav` |
| 14 / 600 / 20 | "Apply for Jobs" | `button-sm` |
| 14 / 700 / 20 | "Apply as Massage Therapist" | `button-sm` |
| 14 / 700 / 20 / +4.9 / UPPER | Hero eyebrow "YES SIR" | `overline-lg` |
| 14 / 900 / 21 / +2.8 | Decorative label | `overline-lg` |
| 14 / 500 / 18.67 | Service highlights "60–90 Min Express Service" | `body-sm` weight 500 |
| 14 / 400 / 20 | "+ GST · doorstep male massage" | `body-sm` |
| 14 / 600 / 20 / +2.52 / UPPER | "PERSONALISE PRICING" | `overline` |
| 14 / 400 / 24 | "Allow location access to…" | `body-sm-relaxed` |
| 14 / 400 / 28 | "New to Yes Sir?…" | `body-sm-relaxed` |
| 14 / 300 / 22.75 | Footer description | `body-sm-relaxed` (weight 400) |
| 14 / 700 / 21 / +0.35 / UPPER | "WE SERVE" footer title | `footer-title` |
| 13 / 600 / 19.5 | "Read on Google" | `link-sm` (14) |
| 12 / 700 / 16 / +2.16 / UPPER | "WHATSAPP SUPPORT" | `overline` |
| 12 / 700 / 16 / +1.68 / UPPER | "SCAN TO CHAT" | `overline` |
| 12 / 300 / 16 | "Default range shown…" | `caption` (weight 400) |
| 12 / 700 / 16 / +0.6 / UPPER | "CHAT ON WHATSAPP" | `button-sm` |
| 11 / 600 / 16.5 | "Available 8 AM – 11 PM" | `micro` |
| 11 / 700 / 16.5 / +3.3 / UPPER | "FOLLOW US" | `overline-sm` |
| 11 / 400 / 16.5 / +0.275 | Copyright | `micro` |
| 11 / 500 / 16.5 / +0.275 | "KVARYS International" | `micro` |
| 10 / 400 / 15 | "months ago" | `caption` (12) |
| 10 / 900 / 15 / +3 / UPPER | "CALL US" | `overline-sm` |
| 10 / 700 / 15 / +1.2 / UPPER | "SCAN TO START" | `overline-sm` |
| 10 / 400 / 10 / +0.5 / UPPER | "GET IT ON" | Use official store-badge artwork |
| 9 / 500 / 9 / +0.45 / UPPER | "DOWNLOAD ON THE" | Use official store-badge artwork |
| 9 / 400 / 13.5 / +0.45 | "Beta" | `micro` (11) |

---

## 7. Typographic rules

### 7.1 Weight

| Font | Weight | Use |
|---|---|---|
| League Spartan | **900** | Stat numerals (1,50,000+, 300+), single-word emphasis at display sizes |
| League Spartan | **800** | Default for display, titles, buttons, overlines |
| League Spartan | **700** | `title-3` to `title-5` and `overline-sm` |
| Poppins | 400 | All body text. (Never 300: it was never loaded on the live site and is too thin on black.) |
| Poppins | 500 | Nav, reviews, review names, lead emphasis, and running sentences at any size (D8) |
| Poppins | 600 | Card titles, FAQ questions, inline emphasis, links |
| Poppins | 700 | Rare; strong inline emphasis only |

League Spartan never goes below 700: thin strokes on a black canvas lose edge definition and the brand voice is "confident".

### 7.2 Tracking

- Display and titles use **negative** tracking, strongest at the largest sizes: −0.02em from 52px up, −0.015em at 40–51, −0.01em at 32, −0.005em at 22–26, 0 at 20 and below. This is milder than the live site's −0.025em because League Spartan is already set tighter than Poppins.
- **Uppercase** needs positive tracking, more as the size drops: 0.02em (20px), 0.03em (16px), 0.06em (14px button), 0.08em (footer titles), 0.20em (12px overline), 0.24em (11px), 0.32em (14px hero eyebrow).
- Body text is always tracking 0.

### 7.3 Case

- Headings: sentence case or title case as written ("Real reviews from our Clients" keeps its live capitalisation). No all-caps headings above 24px; use uppercase only for buttons, overlines, footer titles, and short labels.
- Never uppercase Poppins.
- Never letter-space lowercase.

### 7.4 Two-tone headings (the page's signature move)

The live site highlights **one phrase per heading** in the brand yellow: "for Men,", "10 Cities", "Clients", "Pricing", "Services", "Relax.". Keep this and codify it:

```html
<h2 class="t-title-1">Real reviews from our <em class="t-accent">Clients</em></h2>
```

```css
.t-accent { font-style: normal; color: var(--color-primary); }
```

Rules: one accent phrase per heading; at the end of the heading wherever possible; never more than three words; never gradient-fill it below 40px (colour document, Section 8).

### 7.5 The hero headline

```html
<h1 class="t-display-1">
  Elite Pampering
  <span class="t-hero-line2">
    <em class="t-accent">for Men,</em> <span class="t-dim">by Men.</span>
  </span>
</h1>
```

```css
.t-hero-line2 { display: block; font-size: 0.9em; line-height: 1; }  /* matches live 86.4 / 96 */
.t-dim        { color: rgb(255 255 255 / 0.80); }
```

Desktop result: line 1 = 104px, line 2 = 93.6px. The 0.9em second line is an observed part of the current design and is worth keeping: it gives the headline a "stepped" shape.

### 7.6 Numerals, ₹ and counters

- **Both fonts use proportional digits** and neither offers tabular figures [MEAS]. At League Spartan 900 the digit "1" advances 0.343 em while "0" advances 0.602 em (the other digits 0.55–0.59 em), so a counting number changes width as it ticks. Final-value widths: "1,50,000+" is 4.42 em, "1,45,257+" 4.26 em.
- **Counter fix (stat "1,50,000+"):** render the *final* value in an invisible duplicate to reserve its width, and left-align the live count on top of it. Do not centre a counting number.

```html
<span class="stat">
  <span class="stat__ghost" aria-hidden="true">1,50,000+</span>
  <span class="stat__live" aria-live="off">1,45,257+</span>
</span>
```
```css
.stat { position: relative; display: inline-block; }
.stat__ghost { visibility: hidden; }
.stat__live  { position: absolute; inset: 0; text-align: left; }
```

- **₹ glyph:** present in both fonts [MEAS]. Use the symbol, never "Rs". Set prices as `₹1,599` in League Spartan, with `/hr` in Poppins 600 at 16px and `+ GST` in Poppins 400 at 14px, all on the same baseline.
- **Indian digit grouping:** the live site uses lakh grouping ("1,50,000+"). Keep it, and use `Intl.NumberFormat('en-IN')` in code so it formats correctly.
- **Rupee fallback (optional):** if design review prefers Poppins's ₹ shape to League Spartan's, wrap it: `<span class="rupee">₹</span>` with `.rupee { font-family: var(--font-body); }`.

### 7.7 Punctuation and symbols

- Use curly quotes in reviews: “ ” and ’ (the live site already does).
- Use the en dash for ranges: "60–90 Minute", "8 AM – 11 PM"; the middle dot ` · ` as a separator.
- Arrows, stars, ticks, plus-in-circle: **always SVG icons** (neither font has them).
- Apostrophes and quotes inside uppercase League Spartan labels benefit from `"case"` (Section 5.3).

### 7.8 Measure, wrapping and spacing

| Rule | Value |
|---|---|
| Body measure | 60–75 characters (about **672px at 16px** Poppins; the live site uses 576 / 672 / 768px max-widths) |
| Hero sub-copy max-width | 576px |
| Heading wrapping | `text-wrap: balance` |
| Paragraph wrapping | `text-wrap: pretty` |
| Hyphenation | Off everywhere (`hyphens: manual`) |
| Paragraph spacing | 1em (16px) between paragraphs; 24px between H1 and sub-copy (live `mb-6`, 20px on `sm`) |
| Heading → body gap | 16px for titles, 12px for `title-3` and below |
| Overline → heading gap | 16px |

### 7.9 Links

Inline links: Poppins 500, colour `#F9BA17` on dark, `text-decoration: underline`, `text-underline-offset: 4px`, `text-decoration-thickness: 1px`. The live site's "See how booking works / learn about us / contact our team" row uses white underlined links; either is fine, but pick one and use it everywhere. Focus: 2px outline, 2px offset.

### 7.10 Rendering

```css
html { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; font-kerning: normal; }
```

Light-on-dark text always looks slightly bolder than the same weight dark-on-light (irradiation); another reason body is 400, not 500.

---

## 8. Component specifications

| Component | Text elements → tokens |
|---|---|
| **Header** | Logo (image) · links `nav` (Poppins 14/500, active link yellow with 1px underline) · "Apply for Jobs" pill `button-sm` on yellow with black text · profile icon |
| **Hero** | Eyebrow `overline-lg` yellow, 16px above H1 · H1 `display-1` (+ 0.9em second line) · sub-copy `lead` white 80%, max 576px · primary CTA `button-lg`, 64px tall, `padding-top: .18em` · store badges official artwork · "Currently Serving in **10 Cities**" = `title-4` + `title-2` yellow |
| **City strip** | City names Poppins 600 18/28 white · icons yellow |
| **Social-proof stat** | Number `display-2` weight 900 + yellow "+" · "MEN HAVE TRUSTED YES SIR" `label-lg` · description `lead` white 70% |
| **Review card** | Quote `review` (Poppins 18/500, 29px) · name `review-name` · time `caption` white 60% (12px, not 10) · "Read on Google" `link-sm` yellow · avatar initial League Spartan 800 18px |
| **Booking steps** | Step number `title-2` yellow · step title `title-4` · description `body-ui` white 70% |
| **Service highlights** | Title Poppins 600 16/24 · description `body-sm` |
| **WhatsApp card** | Pill label `overline` · H2 `title-2` with yellow "Relax." · body `body-lg` white 70% · "SCAN TO CHAT" `overline` |
| **Pricing card** | Eyebrow cities `overline` white 60% · price `title-3` (League Spartan 800) + "/hr" Poppins 600 16 · "+ GST · doorstep male massage" `body-sm` white 60% · footnote `caption` italic off (live has italics; drop them) |
| **City tile** | Title `body-strong` yellow · price line `caption` white 60% |
| **Services carousel** | Counter "04 / 06" `title-5` yellow · slide title `title-1` (64/800 on lg) white · tag chips `caption-strong` · CTA `button-lg` |
| **Long-form SEO** | H2 `title-2` · H3 `title-3` · paragraphs `body` (16/28) white 80%, max-width 672px |
| **FAQ** | Question `faq-q` Poppins 600 18/28 · answer `body` · "+" is an SVG |
| **Awards** | "Awards" `title-1` white 80% · "& Recognitions" `title-1` yellow (**solid colour, not the live gradient fill**; see colour doc audit #6) |
| **Contact bar** | Label `overline-sm` yellow · phone/email Poppins 600 20/28 (live 20/700) · caption `micro` white 60% |
| **Footer** | Column titles `footer-title` yellow · links `body-sm` white 70% · "Chat on WhatsApp" `button-sm` · "Get ₹100 OFF on your first booking!" `body-ui` weight 500 with "₹100 OFF" `body-strong` yellow · legal `micro` white 50% |
| **Floating chat widget** | "How can I Help you sir?" script art is an image · input placeholder Poppins 400 14 white 60% · "Start Chat" `button-sm` |

---

## 9. Responsive behaviour

| Concern | Rule |
|---|---|
| Hero H1 on 375px phones | 44px, line-height 1.0. Line 1 "Elite Pampering" ≈ **313px**, line 2 (at 0.9em) ≈ **304px**; both fit a 343px column (375 − 2×16 padding) |
| Hero H1 on 640px (sm, 64px) | Line 1 ≈ 455px, line 2 ≈ 442px; fits a 592px column |
| Hero H1 on desktop (104px) | Line 1 ≈ 740px, line 2 ≈ 717px |
| Longest word | "Pampering" is 4.89 em at weight 800 ≈ 215px at 44px, so it can never overflow a phone column |
| `display-2` on base | 52px. The stat "1,50,000+" at weight 900 is 4.42 em ≈ **230px**, fits; "300+" ≈ 119px |
| `title-1` on desktop | "Real reviews from our Clients" ≈ 845px at 64px: one line inside the 1024px container, wraps to two on tablet and phone (use `text-wrap: balance`) |
| Titles | Step down with the table in Section 5.2; never shrink with viewport units inside a step |
| Uppercase labels | Do not scale with breakpoint; sizes are fixed |
| Body | 16px base for all breakpoints; `lead` drops from 18 to 16 on base |
| Tap targets | Buttons 48px minimum height on mobile; hero CTA 56–64px |
| Line length on mobile | Natural (single column); keep paragraphs ≤ 45 characters per line in cards |
| Orphans | `text-wrap: balance` on all titles; manually insert a non-breaking space between a number and its unit ("60–90&nbsp;Min", "₹999&nbsp;+&nbsp;GST") |

> **How these widths were obtained [MEAS].** Summed advance widths from the League Spartan variable font instanced at weight 800 (900 for numerals), no kerning applied, so real rendering is typically 1–3% narrower. "Elite Pampering" = 7.117 em; "for Men, by Men." = 7.665 em; "1,50,000+" (900) = 4.421 em. Padding of 16px per side on a 375px phone is an assumption; adjust if your layout differs.

---

## 10. Accessibility

| Area | Requirement |
|---|---|
| **Minimum text size** | 11px (`micro`, only for non-essential legal/meta); 12px for anything people must read (captions, timestamps); 14px for UI; 16px for body |
| **Contrast** | See the colour document, Section 12. Body text on black must be white ≥ 50% alpha; yellow text only on black/near-black |
| **Zoom / reflow** | Define all sizes in `rem` (1rem = 16px). Never set `font-size` in `px` on `html`. Layout must survive 200% zoom and 400% reflow at 320px |
| **User text-spacing** | Components must not clip when line-height is 1.5×, paragraph spacing 2×, letter-spacing 0.12em, word-spacing 0.16em |
| **Tight display line-height** | Line-height 1.0 is acceptable only for headings of ≤ 3 lines. Set `overflow: visible` and never clip headings with fixed-height containers |
| **Language** | `<html lang="en-IN">`; mark Hindi spans `lang="hi"` and Bengali `lang="bn"` so screen readers pick the right voice |
| **Uppercase & screen readers** | Use `text-transform: uppercase` in CSS, never typed capitals, so assistive tech reads "Book a massage", not letter-by-letter |
| **Motion** | Counter and reveal animations must respect `prefers-reduced-motion: reduce` (show the final value immediately) |
| **Hidden text** | Any ghost counter (Section 7.6) is `aria-hidden="true"` |

---

## 11. Loading and implementation

### 11.1 Next.js (`next/font`): recommended

The live site is a Next.js app (assets under `/_next/static/…`), so this is a drop-in.

```ts
// app/fonts.ts
import { League_Spartan, Poppins } from "next/font/google";

export const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  variable: "--font-league-spartan",
  display: "swap",
  // Variable font: omit `weight` to load the full 100–900 axis.
});

export const poppins = Poppins({
  subsets: ["latin"],            // add "devanagari" only when Hindi copy ships
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});
```

```tsx
// app/layout.tsx
import { leagueSpartan, poppins } from "./fonts";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${leagueSpartan.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

`next/font` self-hosts the files and generates size-adjusted fallback faces, which stops headline reflow when the font swaps in. This matters here because League Spartan sets 12–17% narrower than the system fallback would.

**Budget:** 1 variable file (League Spartan) + 4 static files (Poppins) = **5 font files, the same count as the live site's 5 Poppins preloads**. (For reference, the full TTFs measured 95 KB for League Spartan and about 153–160 KB per Poppins weight; the Latin-subset WOFF2 files served by `next/font` are far smaller.)

### 11.2 Plain HTML / other frameworks

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@700..900&family=Poppins:wght@400;500;600;700&display=swap">
```

Restricting League Spartan to `700..900` keeps the variable file lean. Self-host both (OFL permits it) for privacy and performance in production.

### 11.3 Core CSS tokens

```css
:root {
  /* Families */
  --font-display: var(--font-league-spartan), "Poppins", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-body:    var(--font-poppins), "Noto Sans Devanagari", "Noto Sans Bengali", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;

  /* Display scale: base */
  --fs-display-1: 2.75rem;  /* 44 */
  --fs-display-2: 3.25rem;  /* 52 */
  --fs-title-1:   2.5rem;   /* 40 */
  --fs-title-2:   2rem;     /* 32 */
  --fs-title-3:   1.625rem; /* 26 */
  --fs-title-4:   1.375rem; /* 22 */
  --fs-title-5:   1.25rem;  /* 20 */

  /* Weights */
  --fw-display: 800; --fw-display-heavy: 900; --fw-title-sm: 700;
  --fw-body: 400; --fw-medium: 500; --fw-semibold: 600; --fw-bold: 700;
}

@media (min-width: 640px) {
  :root {
    --fs-display-1: 4rem;     /* 64 */
    --fs-title-2:   2.5rem;   /* 40 */
    --fs-title-3:   2rem;     /* 32 */
  }
}
@media (min-width: 768px) {
  :root {
    --fs-display-1: 5rem;     /* 80 */
    --fs-display-2: 4rem;     /* 64 */
    --fs-title-1:   3.25rem;  /* 52 */
    --fs-title-4:   1.625rem; /* 26 */
    --fs-title-5:   1.375rem; /* 22 */
  }
}
@media (min-width: 1024px) {
  :root {
    --fs-display-1: 6.5rem;   /* 104 */
    --fs-display-2: 5rem;     /* 80 */
    --fs-title-1:   4rem;     /* 64 */
    --fs-title-2:   3.25rem;  /* 52 */
  }
}

html { font-family: var(--font-body); font-weight: 400; font-size: 100%; }
```

### 11.4 Utility classes

```css
/* ── League Spartan: display & titles ─────────────────────────── */
.t-display-1 { font: var(--fw-display) var(--fs-display-1)/1    var(--font-display); letter-spacing: -0.02em;  text-wrap: balance; }
.t-display-2 { font: var(--fw-display) var(--fs-display-2)/1    var(--font-display); letter-spacing: -0.02em;  text-wrap: balance; }
.t-title-1   { font: var(--fw-display) var(--fs-title-1)/1.05   var(--font-display); letter-spacing: -0.02em;  text-wrap: balance; }
.t-title-2   { font: var(--fw-display) var(--fs-title-2)/1.1    var(--font-display); letter-spacing: -0.015em; text-wrap: balance; }
.t-title-3   { font: var(--fw-title-sm) var(--fs-title-3)/1.15  var(--font-display); letter-spacing: -0.01em;  text-wrap: balance; }
.t-title-4   { font: var(--fw-title-sm) var(--fs-title-4)/1.2   var(--font-display); letter-spacing: -0.005em; }
.t-title-5   { font: var(--fw-title-sm) var(--fs-title-5)/1.25  var(--font-display); }
.t-stat      { font-weight: 900; }                       /* numerals on display-2 */

/* ── League Spartan: uppercase labels ─────────────────────────── */
.t-button-lg, .t-button-md, .t-button-sm,
.t-overline-lg, .t-overline, .t-overline-sm, .t-footer-title {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-feature-settings: "case" 1;
}
.t-button-lg   { font-size: 1.25rem;   font-weight: 800; line-height: 1.4;  letter-spacing: .02em; }
.t-button-md   { font-size: 1rem;      font-weight: 800; line-height: 1.5;  letter-spacing: .03em; }
.t-button-sm   { font-size: .875rem;   font-weight: 800; line-height: 1.43; letter-spacing: .06em; }
.t-overline-lg { font-size: .875rem;   font-weight: 800; line-height: 1.43; letter-spacing: .32em; }
.t-overline    { font-size: .75rem;    font-weight: 800; line-height: 1.33; letter-spacing: .20em; }
.t-overline-sm { font-size: .6875rem;  font-weight: 700; line-height: 1.45; letter-spacing: .24em; }
.t-footer-title{ font-size: .875rem;   font-weight: 800; line-height: 1.43; letter-spacing: .08em; }

/* Optical centring for League Spartan capitals in fixed-height controls */
.btn { display: inline-flex; align-items: center; justify-content: center; padding-top: .18em; }

/* ── Poppins: body & UI ───────────────────────────────────────── */
.t-lead            { font: 400 1rem/1.625 var(--font-body); }
@media (min-width: 768px) { .t-lead { font-size: 1.125rem; } }
.t-body-lg         { font: 400 1.125rem/1.75rem var(--font-body); }
.t-body            { font: 400 1rem/1.75rem     var(--font-body); }
.t-body-ui         { font: 400 1rem/1.5rem      var(--font-body); }
.t-body-strong     { font: 600 1rem/1.5rem      var(--font-body); }
.t-body-sm         { font: 400 .875rem/1.25rem  var(--font-body); }
.t-body-sm-relaxed { font: 400 .875rem/1.5rem   var(--font-body); }
.t-nav             { font: 500 .875rem/1.25rem  var(--font-body); }
.t-review          { font: 500 1.125rem/1.625   var(--font-body); }
.t-review-name     { font: 500 1rem/1.5rem      var(--font-body); }
.t-link-sm         { font: 600 .875rem/1.25rem  var(--font-body); }
.t-caption         { font: 400 .75rem/1rem      var(--font-body); }
.t-caption-strong  { font: 600 .75rem/1rem      var(--font-body); }
.t-micro           { font: 500 .6875rem/1rem    var(--font-body); letter-spacing: .025em; }
.t-faq-q           { font: 600 1rem/1.5rem      var(--font-body); }
@media (min-width: 768px) { .t-faq-q { font-size: 1.125rem; line-height: 1.75rem; } }

/* ── Helpers ──────────────────────────────────────────────────── */
.t-accent { font-style: normal; color: var(--color-primary); }
.t-dim    { color: rgb(255 255 255 / .80); }
p, li, blockquote { text-wrap: pretty; hyphens: manual; }
h1, h2, h3 { hyphens: manual; margin: 0; }
```

### 11.5 Tailwind CSS v4

The live site already uses Tailwind v4, so keep utilities and map the tokens:

```css
@import "tailwindcss";

@theme {
  --font-display: var(--font-league-spartan), "Poppins", system-ui, sans-serif;
  --font-sans:    var(--font-poppins), "Noto Sans Devanagari", "Noto Sans Bengali", system-ui, sans-serif;

  /* Responsive sizes come from the CSS variables in 11.3 */
  --text-display-1: var(--fs-display-1);  --text-display-1--line-height: 1;    --text-display-1--letter-spacing: -0.02em;  --text-display-1--font-weight: 800;
  --text-display-2: var(--fs-display-2);  --text-display-2--line-height: 1;    --text-display-2--letter-spacing: -0.02em;  --text-display-2--font-weight: 800;
  --text-title-1:   var(--fs-title-1);    --text-title-1--line-height: 1.05;   --text-title-1--letter-spacing: -0.02em;    --text-title-1--font-weight: 800;
  --text-title-2:   var(--fs-title-2);    --text-title-2--line-height: 1.1;    --text-title-2--letter-spacing: -0.015em;   --text-title-2--font-weight: 800;
  --text-title-3:   var(--fs-title-3);    --text-title-3--line-height: 1.15;   --text-title-3--letter-spacing: -0.01em;    --text-title-3--font-weight: 700;
  --text-title-4:   var(--fs-title-4);    --text-title-4--line-height: 1.2;    --text-title-4--letter-spacing: -0.005em;   --text-title-4--font-weight: 700;
  --text-title-5:   var(--fs-title-5);    --text-title-5--line-height: 1.25;   --text-title-5--font-weight: 700;

  --text-lead:    1.125rem; --text-lead--line-height: 1.625;
  --text-body-lg: 1.125rem; --text-body-lg--line-height: 1.75rem;
  --text-body:    1rem;     --text-body--line-height: 1.75rem;
  --text-body-ui: 1rem;     --text-body-ui--line-height: 1.5rem;
  --text-body-sm: .875rem;  --text-body-sm--line-height: 1.25rem;
  --text-caption: .75rem;   --text-caption--line-height: 1rem;
  --text-micro:   .6875rem; --text-micro--line-height: 1rem;
}
```

Usage:

```html
<h1 class="font-display text-display-1 text-balance text-white">
  Elite Pampering
  <span class="block text-[0.9em] leading-none"><em class="not-italic text-primary">for Men,</em> <span class="text-white/80">by Men.</span></span>
</h1>

<a class="font-display text-[1.25rem] font-extrabold uppercase tracking-[0.02em] [font-feature-settings:'case'_1]
          inline-flex h-16 items-center rounded-full bg-primary px-10 pt-[0.18em] text-black">
  Book a Massage
</a>

<p class="text-body text-white/80 max-w-[672px] text-pretty">…</p>
```

### 11.6 React: two-tone heading component

```tsx
type Level = "h1" | "h2" | "h3";
const cls = {
  h1: "font-display text-display-1",
  h2: "font-display text-title-1",
  h3: "font-display text-title-2",
} as const;

export function Heading({
  as: Tag = "h2", children, accent,
}: { as?: Level; children: React.ReactNode; accent?: string }) {
  return (
    <Tag className={`${cls[Tag]} text-white text-balance`}>
      {children}{accent && <> <em className="not-italic text-primary">{accent}</em></>}
    </Tag>
  );
}
// <Heading as="h2" accent="Clients">Real reviews from our</Heading>
```

### 11.7 Multi-language fallback (Hindi and Bengali)

| Script | League Spartan | Poppins | Fallback to use |
|---|---|---|---|
| Latin | ✅ | ✅ | none |
| Devanagari (Hindi, Marathi) | ❌ | ✅ (94/128 glyphs) | Poppins (loads via `subsets: ["devanagari"]`), then **Noto Sans Devanagari** |
| Bengali (Kolkata) | ❌ | ❌ | **Noto Sans Bengali** |

Because League Spartan has no Indic glyphs, **headlines in Hindi or Bengali must switch to the body family**: apply `:lang(hi) .t-display-1, :lang(bn) .t-display-1 { font-family: var(--font-body); font-weight: 700; letter-spacing: 0; }` (and the same for every League Spartan class) so mixed-script headings don't fall back to a random system font.

---

## 12. Figma setup

Create these **Text Styles** with exact names so code and design match 1:1.

| Style name | Font · weight | Size / line-height / tracking |
|---|---|---|
| `Display/1 Desktop` | League Spartan ExtraBold | 104 / 104 / −2.08px |
| `Display/1 Tablet` | League Spartan ExtraBold | 80 / 80 / −1.6px |
| `Display/1 Mobile` | League Spartan ExtraBold | 44 / 44 / −0.88px |
| `Display/2 Desktop` | League Spartan ExtraBold (Black for numerals) | 80 / 80 / −1.6px |
| `Title/1 Desktop` | League Spartan ExtraBold | 64 / 67 / −1.28px |
| `Title/2 Desktop` | League Spartan ExtraBold | 52 / 57 / −0.78px |
| `Title/3` | League Spartan Bold | 32 / 37 / −0.32px |
| `Title/4` | League Spartan Bold | 26 / 31 / −0.13px |
| `Title/5` | League Spartan Bold | 22 / 28 / 0 |
| `Button/LG` · `MD` · `SM` | League Spartan ExtraBold, UPPER | 20/28 +0.4px · 16/24 +0.48px · 14/20 +0.84px |
| `Overline/LG` · `Base` · `SM` | League Spartan ExtraBold / Bold, UPPER | 14/20 +4.48px · 12/16 +2.4px · 11/16 +2.64px |
| `Body/Lead` | Poppins Regular | 18 / 29 / 0 |
| `Body/LG` · `Base` · `UI` | Poppins Regular | 18/28 · 16/28 · 16/24 |
| `Body/Strong` | Poppins SemiBold | 16 / 24 |
| `Body/SM` · `SM Relaxed` | Poppins Regular | 14/20 · 14/24 |
| `Nav` | Poppins Medium | 14 / 20 |
| `Review` · `Review Name` | Poppins Medium | 18/29 · 16/24 |
| `Caption` · `Caption Strong` · `Micro` | Poppins Regular / SemiBold / Medium | 12/16 · 12/16 · 11/16 |

Create mobile/tablet variants of Titles as a Figma **variable mode** ("Viewport": Mobile / Tablet / Desktop) holding the sizes in Section 5.2, so one text style flips by mode.

Figma note: letter-spacing can be entered as a percentage of font-size (−2% = −0.02em). Using percentages keeps the tracking correct if a style's size changes between modes.

---

## 13. Do and don't

### Do
- Use League Spartan for anything uppercase or 20px and up; Poppins for mixed-case text under 20px.
- Set an explicit line-height on every League Spartan style (its default is 0.92).
- Keep the two-tone heading pattern: one yellow phrase per heading.
- Keep the hero second line at 0.9em.
- Use real SVG icons for arrows, stars, ticks.
- Compensate League Spartan capitals with `padding-top: .18em` in fixed-height buttons.
- Reserve counter width so numbers don't jitter.
- Define sizes in `rem`.

### Don't
- Don't set mixed-case League Spartan below 20px.
- Don't use League Spartan weights below 700, or Poppins 300.
- Don't uppercase Poppins, or letter-space lowercase.
- Don't carry over 9–10px text; the floor is 11px.
- Don't use a gradient fill on yellow heading words below 40px.
- Don't mix three weights in one heading.
- Don't use italics anywhere; no italic face is loaded, so the browser would fake one. (The live pricing footnote is italic; drop it.)
- Don't leave Hindi or Bengali headlines in League Spartan; they will silently fall back.
- Don't justify text, or centre-align paragraphs longer than three lines.

---

## 14. QA checklist before hand-off

- [ ] Every text layer maps to one of the 31 tokens in Section 5; no ad-hoc sizes.
- [ ] League Spartan appears only at ≥ 20px mixed-case or in uppercase.
- [ ] No weight 300 or 900-for-Poppins anywhere; League Spartan only 700/800/900.
- [ ] Smallest text on the page is 11px, and 11px is used only for non-essential meta.
- [ ] Hero H1 fits on two lines at 375px (44px) and the second line is 0.9em.
- [ ] All uppercase buttons have the 0.18em optical-centring offset.
- [ ] ₹ renders correctly in League Spartan at every price size; confirmed visually on device.
- [ ] Counters are left-aligned over a width-reserving ghost.
- [ ] `text-wrap: balance` on titles; no orphaned single words.
- [ ] `<html lang="en-IN">`; Hindi/Bengali switches headings to the body family.
- [ ] Total font files ≤ 5 (1 League Spartan variable + 4 Poppins).
- [ ] `font-display: swap` with `next/font` fallback metrics; no visible layout shift on font swap.
- [ ] Text survives 200% zoom and the WCAG text-spacing overrides.
- [ ] Colours checked against the colour system document.

---

## Appendix A. Method and what to verify by eye

- **Live values:** every text node's computed `font-size`, `font-weight`, `line-height`, `letter-spacing` and `text-transform` at 1920 × 858, de-duplicated to the 69 styles above; `@font-face` rules and `font-family` computed on 302 text elements; Tailwind classes on all headings.
- **Font values:** read directly from `LeagueSpartan[wght].ttf` and `Poppins-*.ttf` (google/fonts repository) with fontTools: units per em, ascender/descender, cap-height, x-height, glyph coverage, OpenType features, and per-string advance widths (no kerning).
- **Calibrated values [CAL]:** the sizing ladder (×1.058, rounded), line-heights, tracking and uppercase letter-spacing for League Spartan are my design recommendations computed from the metrics. They have **not been rendered and checked in a browser**. Before sign-off, render the hero, a card and a button with the real fonts and confirm: (1) the 104px headline's visual weight against the photograph, (2) the ₹ glyph at price sizes, (3) uppercase button centring.
- **Not verified:** mobile (<640px) values come from the live Tailwind classes, not from a mobile render; the screenshot supplied is desktop only.
