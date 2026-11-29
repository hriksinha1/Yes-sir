# Open Questions

Business decisions and facts the redesign could not confirm. Updated 29 Nov 2026.

## Contact details (changed in this redesign)

The previous build used phone **+91 924 024 1690** and WhatsApp **wa.me/919147212865**. The live site
(https://yes-sir.in, home and /contact-us, checked 29 Nov 2026) publishes **+91 760 307 0744** for both
calls and WhatsApp, so the page now uses that number. Please confirm which number support answers.

The WhatsApp QR image (`assets/images-source/whatsapp-qr.jpg`) is no longer shown: its target could not
be decoded here and may point at the old number. If the QR is wanted on desktop, supply one generated
for the confirmed number.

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
- Services other than Massage Therapy (YesRoom, Looks Makeover, Fitness Training, Meditation Lesson, Body Hair Removal): the live homepage names only Massage Therapy in its rendered text. Confirm the five others, their tags and that `/contact-us` handles callback requests.
- The Instagram handle `yessirservices`.

## Decisions taken for the owner (reversible)

- Header navigation reduced to the conversion set (Services, Pricing, How it works, FAQ, Contact) plus Book a Massage; About, Blog, YesRoom and Apply for jobs moved to the mobile menu and footer (architecture spec, decision 1).
- The geolocation helper stays replaced by a city select (decision 3).
- Closing H2 kept as "Your next hour is yours." (decision 4).
- Canonical URL set to `https://yes-sir.in/`, assuming this page replaces the live homepage. Change it in `index.html` if the page stays on another domain.

## Photography

The treatment photographs appear to be generated imagery. A real shoot is recommended; the brief for it
is in `docs/design/art-direction.md`, Section 4. `trust-session-2.webp` (669px wide) also needs a larger original.
