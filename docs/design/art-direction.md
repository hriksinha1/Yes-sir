# Yes Sir: art direction, "modern masculine editorial luxury"

Document date: 29 Nov 2026. Applies to the homepage built from `src/App.tsx`.
Precedence: this file records design decisions made inside the limits of `yes-sir-ui-architecture.md`,
`yes-sir-typography-system.md` and `yes-sir-color-system.md`. Where it seems to disagree with them, they win.

## 1. The idea in one paragraph

A men's grooming magazine, not a spa template. Black paper, a single gold ink, League Spartan set
large like a masthead, Poppins for everything you read. Photographs are treated as full-bleed
editorial spreads that meet the black canvas with a soft edge, never as rounded cards. Structure comes
from ruled lines (hairlines), numbered indexes and ledgers, the way a printed rate card or a
contents page is organised. Gold marks only three things: the booking action, prices and numerals,
and the hero's "for Men,". Section headings are plain white (an unslop pass on 29 Nov 2026 removed
the gold word from every H2, because a highlight on every heading made nothing stand out); the one
exception is "3 clicks", which is a figure. Headings and labels carry no trailing period; the
hero tagline "for Men, by Men." keeps its own as brand wording. Icons are lucide at 16 (inline) or
18 (leading and controls), one 1.5 stroke.

## 2. Reference principles

No reference site was browsed during this build; the board below is written from known patterns in
hospitality, grooming and wellness brands (Aesop, Six Senses, Soho House, Le Labo, Mr Porter's
journal pages). Only principles were taken, never layouts, copy or effects.

| Principle | Where it shows on the page |
|---|---|
| Photographs as spreads, edge to edge, text kept on the canvas beside them | Hero (photo right), closing CTA (photo left, the mirror of the hero) |
| Ruled ledgers instead of cards | Worry → answer table, price rate card, city index, steps track, FAQ, contact rows |
| Numbered indexes as navigation | Service index (01–06), steps (01–03), worry rows (01–04) |
| One display face set big, one reading face | League Spartan display and labels; Poppins for every sentence |
| A single accent used as ink, not paint | Gold ≤ 3% of a viewport; never a gold section ground |
| Quiet motion that answers the hand | 2px lifts, 1.03 photo zoom, underlines that draw, a one-time hero entrance, parts that arrive once as they scroll in |

## 3. Decisions

| # | Decision | Choice and reason |
|---|---|---|
| 1 | Hero composition | 12-column split: copy in columns 1-7, the treatment photograph framed at 5:6 in columns 8-12, cropped so both people are whole and the wall sign is out of frame. Nothing overlaps the photo. The H1 uses `--fs-hero` (display-1 capped at 92px) so "Elite Pampering" holds one line in its column. The facts ledger sits directly under the offer. Phones: photo first (4:3 from the right edge), copy under it. |
| 2 | Image treatment | One grade for every frame: `saturate(0.92) contrast(1.04)` (`--photo-filter`). Scrims only where a photo meets text (`--g-photo-edge`, `--g-photo-floor`). Photos are never tinted gold. |
| 3 | Content width | 1240px container, 12-column grid, `--grid-gap` 24–40px. Running text capped at 44–60ch. |
| 4 | Type hierarchy | H1 `display-1` with the 0.9em second line from the spec. Every H2 `title-1`. Display H3s `title-4`. FAQ questions stay Poppins 600 (`faq-q`) as the spec requires for accordion rows. Figures (1,50,000+, ₹999, step numerals) at `title-1`, never larger than an H2. |
| 5 | Section grounds | Alternation of `--bg-canvas` (#000) and `--bg-band` (#09090B); photo spreads open and close the page. Hairlines (`--border-default`, `--border-strong`) separate parts inside a section. |
| 6 | Photo ratios | Hero and closing: 5:6 frames (16:9 / 4:3 on tablets and phones). Trust: 4:5. Problem: 4:3, sticky beside the cards. Services stage: 16:9 (the photographs' own shape; 4:3 on phones). Corners `--radius-photo` 12px. Each photograph's faces and working hands are recorded in `src/data/images.ts`; a browser test checks at 14 viewport sizes that both people stay in frame and no text covers them. |
| 7 | Card construction | One card, `.panel` (band ground, hairline, 12px). Used where content is a set of equal items: the four worry→answer cards, the three rate cards, the three steps. Ruled rows remain for indexes (services, FAQ, contact). |
| 8 | CTA placement | "Book a Massage" (one `BookingLink` component) in the hero, in the city-check card, after How it works, in the closing section, in the header (outline while another booking CTA is on screen, gold otherwise) and in a phone sticky bar (only when no other booking CTA or the footer is visible). A test scrolls the page and fails if two gold buttons ever share the screen. All buttons are 12px rounded rectangles. |
| 9 | Navigation | Fixed header, solid with blur after 8px of scroll; the link for the section in view is gold and underlined (`aria-current`). In-page links only (Services, Pricing, How it works, FAQ, Contact); About, Blog, YesRoom and Apply for jobs live in the mobile menu and footer. Phones: a full-screen shadcn Sheet, modal and focus-trapped. |
| 10 | Motion language | One curve, `--ease-out` cubic-bezier(0.22, 1, 0.36, 1); Motion (`motion` 14) for everything tied to the scroll, CSS for states. **On load:** the hero copy rises in a 80ms stagger and its photograph fades in while settling from 1.06. **On scroll, once** (`src/motion/page-motion.ts`): headings and card groups rise 24px with a 70ms stagger; reviews slide in from the right; photograph frames open from the top as they arrive; the steps' rules draw; 1,50,000+ and 300+ count up. **Tied to the scroll:** a page-progress hairline under the header; the trust and services photographs drift ±2.5% inside their frames; the hero photograph eases away as the hero leaves. **Interaction:** one gold bar glides between service tabs on a spring without bounce; choosing a city settles its price into place; buttons step their arrow and press to 0.98, photos zoom 1.03 inside the frame, links draw an underline. The prerendered page is the finished state: nothing on the first screen waits for JavaScript, and reduced motion or no JavaScript shows everything at once. No smooth scrolling (it delayed keyboard focus), no loops, no pinning. |

## 4. Photography inventory

Sources live in `assets/images-source/` (not served). `npm run images` (`scripts/build-images.py`)
writes responsive WebP files to `public/images/`. Sizes are the source files.

| Source file | Dimensions | Ratio | Size | Used for | Suitability and quality |
|---|---|---|---|---|---|
| `trust-session-5.webp` | 1672×941 | 16:9 | 138 KB | Hero; share image | Strongest frame: therapist and relaxed client, warm, clear service. In-photo "YES Sir" sign cropped out at the hero's left edge. |
| `trust-session-3.webp` | 1672×941 | 16:9 | 132 KB | Closing CTA | Same set as the hero; used at the other end of the page with a mirrored crop. |
| `trust-session.webp` | 1411×752 | 16:9 | 66 KB | Trust (4:5 crop) | Older client, shoulders; widens the audience age shown. |
| `trust-session-2.webp` | 669×365 | 16:9 | 17 KB | Problem section | Calm head massage. Low resolution: shown at most ~520px wide. Needs a larger original. |
| `massage-therapy.webp` | 1672×941 | 16:9 | 208 KB | Services: Massage Therapy | Official service image. |
| `yesroom.webp` | 1672×941 | 16:9 | 130 KB | Services: YesRoom | Empty private suite. |
| `looks-makeover.webp` | 1672×941 | 16:9 | 82 KB | Services: Looks Makeover | Grooming. |
| `fitness-training.webp` | 1448×1086 | 4:3 | 91 KB | Services: Fitness Training | Trainer portrait. |
| `meditation.webp` | 1672×941 | 16:9 | 82 KB | Services: Meditation Lesson | Calm room. |
| `body-hair-removal.webp` | 1672×941 | 16:9 | 106 KB | Services: Body Hair Removal | Treatment in progress. |
| `hero.webp` | 6750×6750 | 1:1 | 923 KB | Not used | Cut-out with a gold glow halo and heavy smoothing; read as cheap beside the treatment photographs, and 923 KB. Kept as a source only. |
| `whatsapp-qr.jpg` | 300×300 | 1:1 | 28 KB | Contact block, desktop only (re-saved as lossless PNG) | Decoded: opens wa.me/919147212865, the live support WhatsApp. Hidden on touch devices. |
| `yes-sir-logo.png` | 3275×1424 | — | 545 KB | Header, footer (320w WebP, 19 KB); icons | Wordmark. Favicon and touch icon are cut from its "YES". |
| `trust-badge-1..3.png` | 500×500 | 1:1 | 115–154 KB | Trust section (160w WebP, 12–14 KB) | Business artwork, shown once (previously three times). |
| `award-business-standard.png`, `award-ani.png` | 1200×1200 | 1:1 | 92–108 KB | Not used | The press row now cites both outlets by name in the page's own type: the ANI mark was illegible at strip size. |
| `badge-app-store.svg`, `badge-google-play.png` | — | — | — | Store links | Apple's and Google's official badges, downloaded from their badge guidelines pages on 29 Nov 2026; never redrawn. |
| `award-bbc.png`, `award-startup.png`, `award-eiilm.png`, `award-kvarys.png` | 1200×1200 | 1:1 | 137–235 KB | Not used | File names do not match contents: "award-bbc" shows "Google Reviews 4.9/5 · DPIIT certified", "award-startup" shows EIILM, "award-eiilm" shows "Kolkata Ventures", "award-kvarys" shows Bengal Business Council. See OPEN_QUESTIONS. |

`trust-session-4.webp` was a byte-identical copy of `massage-therapy.webp` and was removed.

**An honest note on the photographs.** The treatment photographs look generated (glossy skin, staged
branded signage in every room). They are the business's own supplied assets, so they are used, but a
real shoot (two therapists, two clients of different ages, a home setting and a YesRoom, daylight and
evening) would do more for trust than any layout change.
