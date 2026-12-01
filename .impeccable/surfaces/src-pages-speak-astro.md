---
version: 1
slug: "src-pages-speak-astro"
primary_target: "src/pages/speak.astro"
related_targets: []
---

# /speak

Mode: Persuade. Audience: developers and builders in Sydney thinking about giving a meetup talk, many first-timers, mostly on phones. Action: send a talk proposal. Proof: real meetup photos and real DevFest Sydney 2026 talk titles. Constraints: the site's established look (dark, Google Sans, GDG colours, shared header and footer); the API's fields; WebMCP tool and /speak.md stay in step. Chosen from a three-card round: "The room stays in view".

## Direction contract

THESIS: The room you'd be speaking to stays on screen while you write. Refuses the category default of a masthead banner over a long single-column form with a sidebar.

OWN-WORLD: The site's own world: Black 02 page, #272727 fields, Google Sans with bold display and regular body, Google Sans Code only for times and data, core blue for the current step and primary action, text-safe 300 tints for coloured text, pill buttons. Real meetup photography, dimmed by the site's hero filter, is the dominant material.

STORY: The visitor sees a real room and real talks people like them gave, believes first-timers and non-Google topics are wanted, and sends a proposal in three short steps without losing their draft.

FIRST VIEWPORT: Desktop: left half is a full-height photo held still while the right half scrolls; over its lower third, the headline "Share what you know.", a one-line lede, and three real DevFest 2026 talk titles with speakers. Right half: a returning-speaker portal line, a three-part step indicator (Your talk, About you, Anything else), step 1's heading and fields, Next button above the fold. Phone: a short photo band with the headline, then the step indicator and step 1 within the first screen and a half.

FORM: Sticky photo split with a stepped form, second of my seven grounded structures to reach the table (dealt as card two), signature interaction: changing step crossfades the photo to the next room and swaps the talk titles, while the step panel slides in. seed:ae33980b52a07b05

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Adaptations (recorded after the finish review)

- Talk titles: two per step on desktop, one on phones, so the phone band stays short and the form starts on the first screen and a half.
- Phones: the stage is a band at the top that scrolls away; on a step change the page scrolls to the step indicator, so the crossfade is a desktop moment. The indicator carries progress on phones.
- Next sits in a sticky bar at the bottom of the panel, since step 1 is taller than a 900px window.
