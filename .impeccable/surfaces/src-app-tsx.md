---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

## Surface
- Target: `src/App.tsx`, the Yes Sir homepage.
- Mode: Persuade.
- Audience: Men in the ten Indian cities shown on the official site who want to compare and book verified male therapists.
- Job and action: Explain private at-home massage and YesRoom options, then send visitors to the official booking flow or support.
- Proof and content: The supplied full-page screenshot, current first-party pricing, city coverage, service copy, published reviews, QR code, and recognition assets.
- Constraints: Preserve the screenshot's full section order and black/gold identity; use authentic assets and current claims only; keep the Figma source untouched; no booking backend or invented city lookup.

## Direction contract
THESIS: Make a private, male-to-male wellness booking feel clear and credible before the visitor commits; refuse a generic spa landing page or app-only splash.
OWN-WORLD: Carry the Yes Sir black-and-gold identity with white and muted-grey type, League Spartan display lettering, Poppins body copy, real service photography, and the precise contrast and spacing of the supplied reference.
STORY: Preserve the screenshot's sequence from offer and proof through reviews, booking steps, WhatsApp, pricing, city coverage, services, SEO copy, FAQ, recognition, contact, and footer. Booking goes to the first-party site; support stays reachable by phone, email, and QR.
FIRST VIEWPORT: Keep the logo and navigation above the full-width darkened service photograph; place the large two-line brand message and concise offer centrally, with the gold booking action and official app links immediately visible.
FORM: User-pinned screenshot-led reconstruction, not a new visual direction. The brief says, "Reproduce the supplied layout, dimensions, spacing, typography, gradients and section structure." seed: none (pinned).
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved decisions
- Browser geolocation will only be requested after an explicit click. Since this build has no reverse-geocoding service, successful permission will invite the visitor to choose from the verified city list rather than claim a detected city.
- The live site exposes six service names but only two first-party service photographs in the available page assets; use only verified photography and do not repurpose images as invented service art.
