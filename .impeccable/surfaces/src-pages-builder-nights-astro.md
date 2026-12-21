---
version: 1
slug: "src-pages-builder-nights-astro"
primary_target: "src/pages/builder-nights.astro"
related_targets: ["src/lib/builderNights.ts","src/components/NextBuilderNight.tsx"]
---

# /builder-nights

Mode: Persuade. Audience: Sydney developers and builders with a project, from an idea to something working, deciding whether to apply for a limited seat. Action: apply for the next Builder Night (Luma, via the event's Bevy ticket link). Proof: a real GDG Sydney workshop room photo, the real application questions, the real selection rules, the next night's real details. Constraints: the site's established look; no invented times, figures or quotes; organiser-only notes from the source doc stay off the page, except the priority for tailored applications, which organisers chose to publish. No rolling list: people apply for each night. Source of truth: the Builder Night Questionnaire Google Doc (questionnaire tab and event bio tab). Chosen from a three-card round: "One evening, start to finish".

## Direction contract

THESIS: The page is one Builder Night told in order, from applying to leaving with more of your project. Refuses the category default of an event hero over a grid of equal "what's in store" cards.

OWN-WORLD: The site's own world: Black 02 page, #272727 surfaces, Google Sans bold display and regular body, Google Sans Code only for step numbers, seat counts and dates, core blue for the current step and Apply, 300 tints for coloured text, pill buttons. A real workshop-room photo under the shared hero filter carries the hero.

STORY: The visitor sees a room of people building, understands a night is hands-on and selective (limited seats, tailored applications and new people first), learns exactly what the application asks so they can answer well, and applies for the next night.

FIRST VIEWPORT: Desktop: full-width photo hero at the shared height; lower left, "An evening / to build." and a two-line lede; right, the next-night card (name, date and Apply; never the venue, which goes to approved attendees only). Below the hero edge, the five-step strip (Apply, Get picked, Arrive, Build, Leave with more) begins. Phone: heading, lede and the card's Apply within the first screen.

FORM: Ordered evening with a sticky step strip, third of my seven grounded structures (dealt as card two). Signature interaction: the step strip sticks under the header and marks the step you are reading with the blue rule, like /speak's indicator; each step is a jump link. seed:7e4f88ed42779743

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
