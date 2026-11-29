# Open Questions

Business decisions and facts the redesign could not confirm. Updated 29 Nov 2026.

## Contact details (corrected 29 Nov 2026)

An earlier pass of this redesign switched the page to **+91 760 307 0744**. That was wrong: it is a
hardcoded fallback in the live site's JavaScript, shown only until the page loads its real support
record. The live record (`prod-backend.yes-sir.in/api/v2/support-contact/active`, updated 5 Nov 2026)
and the rendered live page both say:

- Phone: **+91 924 024 1690**
- WhatsApp: **wa.me/919147212865** (the WhatsApp QR decodes to `https://wa.me/919147212865?text=Hi`)

The page now uses those, and the QR is shown again on desktop. A test fails if 760 307 0744 ever
reappears. Still to confirm: the record lists **admin@yes-sir.in** while every page shows
**accounts@yes-sir.in** (the page keeps accounts@).

The live site's own search-engine data (the `telephone` in its JSON-LD) already says 924 024 1690; its
FAQ text still says 760 307 0744. The business may want to fix that on yes-sir.in too.

## Broken links found and fixed

- `/male-to-male-massage-bengaluru` returned 404; the live site uses `/male-to-male-massage-bangalore`.
- `/privacy-policy` and `/cancellation-refund-policy` returned 404; the live footer uses `/privacy` and
  `/cancellation-policy?section=7`.
- The ANI article returns 403 to automated checks (bot protection); it could not be verified to load.

## Recognition assets

Were the following four recognition items intentionally removed?

- DPIIT / Startup India
- BBC
- EIILM
- KVARYS

Their source file names do not match their artwork: `award-bbc.png` shows "Google Reviews 4.9/5 · DPIIT
certified", `award-startup.png` shows EIILM, `award-eiilm.png` shows "Kolkata Ventures" and
`award-kvarys.png` shows Bengal Business Council. The 4.9/5 rating is not stated anywhere on the live
site, so it is not used. Please confirm the correct artwork and links before any of them return.

The Business Standard and ANI article URLs match the press links on the live site.

## Claims to confirm (with an "as of" date)

- 1,50,000+ men served; 300+ verified therapist profiles; ₹100 OFF on the first booking; "We reply within 60 minutes". All four appear on the live site.
- Whether the six reviews may be quoted, and links to them on Google and the Play Store.
- Services: all six (Massage Therapy, YesRoom, Looks Makeover, Fitness Training, Meditation Lesson, Body Hair Removal) and their tags are confirmed on the live carousel. Their "Request a callback" buttons go to `/login` on the live site, so the page now does the same and says sign-in comes first. Confirm a callback request is actually handled after sign-in.
- The Instagram handle `yessirservices`.

## Decisions taken for the owner (reversible)

- Header navigation reduced to the conversion set (Services, Pricing, How it works, FAQ, Contact) plus Book a Massage; About, Blog, YesRoom and Apply for jobs moved to the mobile menu and footer (architecture spec, decision 1).
- The geolocation helper stays replaced by a city select (decision 3).
- Closing H2 kept as "Your next hour is yours." (decision 4).
- Canonical URL set to `https://yes-sir.in/`, assuming this page replaces the live homepage. Change it in `index.html` if the page stays on another domain.

## Photography

The treatment photographs appear to be generated imagery. A real shoot is recommended; the brief for it
is in `docs/design/art-direction.md`, Section 4. `trust-session-2.webp` (669px wide) also needs a larger original.
