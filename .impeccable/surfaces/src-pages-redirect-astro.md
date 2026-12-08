---
version: 1
slug: "src-pages-redirect-astro"
primary_target: "src/pages/[redirect].astro"
related_targets: ["src/lib/redirects.ts"]
---

# Redirect page (short links: /credits, /1-dec)

Mode: Operate. The visitor's task is to arrive at the destination; the page is on screen for a fraction of a second, or up to 1.2s when Analytics is slow or blocked.

- Audience: people who scanned a QR code or tapped a short link at a meetup or DevFest, usually on a phone.
- Job: say where they are going, so a Google sign-in page after it is expected, and get out of the way.
- Content: a per-link label from src/lib/redirects.ts, plus the destination's domain. No other claims.
- Constraints: leaves as soon as Analytics confirms the page_view (1.2s cap); the user chose "as fast as possible", so nothing waits on the animation. Logo is never altered or animated.
- Decided with the user (2026-12-08): name each destination per link; keep today's timing.

## Direction contract

THESIS: A doorway out of the site, not a loading screen. It names where you're going in the site's own display voice and shows the hop with the site's own progress rule. It refuses the centred logo-over-spinner arrangement every redirect page ships.

OWN-WORLD: Black 02 page. The header logo sits exactly where the site header puts it. Off White Google Sans 700 display heading, tight tracking; Soft Grey sentence below. A 3px rule split in four segments, filled in core blue, red, yellow and green: the /speak step-bar vocabulary. A ghost pill for the stalled case.

STORY: The visitor sees they are leaving GDG Sydney for a named thing on a named domain, trusts the hop, and lands. If it stalls, they press Continue.

FIRST VIEWPORT: Logo top-left at the header's 92px position on the container gutter. Lower-left on the same gutter: heading (DESIGN.md Display token, clamp(3rem, 8vw, 5.5rem), balanced), "Taking you to g.dev" beneath it, then the four-segment rule (max 26rem) filling left to right over about 1s. The Continue pill fades in under it after 2s.

FORM: The site's own hero-caption arrangement (heading low on the left), first on my ordered list; seed: none (narrow surface, no roll was run).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
