---
name: GDG Sydney
description: The public site of Google Developer Group Sydney, dark only, built from real event photos and Google's core colours.
colors:
  core-blue: "#4285F4"
  core-green: "#34A853"
  core-yellow: "#f9ab00"
  core-red: "#EA4335"
  blue-text: "#8ab4f8"
  green-text: "#81c995"
  yellow-text: "#fdd663"
  red-text: "#f28b82"
  black-02-page: "#1e1e1e"
  ink-band: "#141414"
  surface: "#272727"
  surface-raised: "#303030"
  off-white: "#f0f0f0"
  body-text: "#d6d6d4"
  soft-text: "#b4b4b0"
  muted-text: "#9aa0a6"
  hairline: "rgba(255, 255, 255, 0.1)"
  field-border: "rgba(255, 255, 255, 0.36)"
  field-border-soft: "rgba(255, 255, 255, 0.22)"
  on-accent: "#1e1e1e"
typography:
  display:
    fontFamily: "Google Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(3rem, 8vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Google Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Google Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Google Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  body-small:
    fontFamily: "Google Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Google Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.825rem"
    fontWeight: 700
  nav:
    fontFamily: "Google Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
  data:
    fontFamily: "Google Sans Code, Roboto Mono, monospace"
    fontSize: "0.8rem"
    fontWeight: 400
    fontFeature: "tnum"
rounded:
  hairline: "2px"
  focus: "4px"
  field: "10px"
  option: "12px"
  card: "16px"
  pill: "100px"
spacing:
  field-stack: "0.4rem"
  option-gap: "0.75rem"
  field-gap: "1.5rem"
  step-gap: "2rem"
  form-gap: "2.75rem"
  gutter: "clamp(1.25rem, 5vw, 3rem)"
  section: "clamp(4rem, 7vw, 6rem)"
components:
  button-primary:
    backgroundColor: "{colors.core-blue}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.78em 1.8em"
  button-step:
    backgroundColor: "{colors.core-blue}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "0.75em 1.75em"
    height: "48px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.off-white}"
    rounded: "{rounded.pill}"
    padding: "0.78em 1.8em"
  button-dark:
    backgroundColor: "{colors.off-white}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
  field-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.body-text}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "0.7rem 0.875rem"
  radio-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.off-white}"
    rounded: "{rounded.option}"
    padding: "1.125rem 1.25rem"
  month-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.soft-text}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "44px"
  month-chip-selected:
    backgroundColor: "rgba(66, 133, 244, 0.15)"
    textColor: "{colors.off-white}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "1.75rem"
  tooltip:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.soft-text}"
    rounded: "{rounded.field}"
    padding: "0.7rem 0.875rem"
---

# Design System: GDG Sydney

## Overview

**Creative North Star: "The Room You'd Speak To"**

The site is a dark room lit by its own photographs. A Black 02 page carries real GDG Sydney event photos, darkened by one shared filter so white type reads over them, and the type is Google Sans set big and tight for headings, plain and regular for everything else. Google's four core colours appear as small, purposeful marks (a step underline, a selected chip, a track swatch, a solid button) rather than as fills across the page. Coloured text always uses the lighter 300 tints, never the core colours.

Pages open on a photograph. Most pages use a full-width hero at a shared height with a scrim and a heading in the lower-left; `/speak` holds the photo still in the left half while the form scrolls in the right. The header is see-through over that photo and fills in with the page colour once the visitor scrolls. Density is calm: one column of content at reading width, generous section padding with space, not rules, between sections, and no decoration that is not a photo, a brand colour or the logo.

Motion is quiet and short (0.15s to 0.25s for state, about 0.5s for content arriving) with one signature moment: on `/speak`, changing step crossfades the stage to the next room's photo while the photo comes into focus. Every animation drops to an instant change under reduced motion.

**Key Characteristics:**
- Dark only: Black 02 page, #272727 surfaces, Off White headings.
- Real event photography as the dominant material, under one shared filter.
- Google Sans 700 for headings and actions, 400 for body, 500 for navigation; Google Sans Code only for times, counts and step numbers. No italics.
- Core colours as marks and fills; 300 tints for coloured text.
- Pill buttons and chips; softly rounded fields and cards.
- A single 3px Light Blue focus ring across every link and control.

## Colors

Four Google core colours on a near-black page, with a ladder of warm greys for text and a text-safe tint for each core colour.

### Primary
- **Google Blue** (core-blue): the action colour. Solid primary buttons, the current step's top rule, a selected radio or month chip's border, the focus border on a field, and text selection (at 45%). Tints of it (12% and 15%) mark selected options and the field focus glow.
- **Light Blue** (blue-text): every blue that is text or a ring: inline links, the copy-prompt and example-abstract controls, the caret, and the site-wide focus outline.

### Secondary
- **Google Green** (core-green) with **Light Green** (green-text): success. Green fills an event card's RSVP button; Light Green colours the success tick on `/speak`.
- **Google Yellow** (core-yellow, the Yellow 600 `#f9ab00`, not `#FBBC05`) with **Light Yellow** (yellow-text): event card and track accents.
- **Google Red** (core-red) with **Light Red** (red-text): errors. Light Red carries field error text, the invalid field border and the required asterisk.

### Neutral
- **Black 02** (black-02-page): the page itself, the solid header, the mobile menu and the sticky form bar.
- **Ink** (ink-band): deep bands darker than the page; the photo stage's backing before its image loads.
- **Surface** (surface): cards, text fields, radio cards and month chips.
- **Raised Surface** (surface-raised): tooltips, hover wells and image wells.
- **Off White** (off-white): headings, labels, strong text, selected option text.
- **Body Grey** (body-text): running text and navigation links (11.4:1 on the page).
- **Soft Grey** (soft-text): secondary copy such as step subtitles, ledes on cards and the "after the form" text (8.0:1).
- **Muted Grey** (muted-text): hints, placeholders, optional markers and the draft status (6.3:1 on the page, 5.7:1 on a surface).
- **Hairline** (hairline): card outlines and the fixed header's bottom edge. Not for dividing sections or list rows.
- **On Accent** (on-accent): dark text on solid green, yellow and red fills, and on the Off White button.

### Named Rules
**The Tint-For-Text Rule.** Core blue, green, yellow and red are fills, borders and marks. Any coloured text, link or ring uses its 300 tint (blue-text, green-text, yellow-text, red-text), because the core colours fail AA as small text on the dark page.

**The Dark-Label Rule.** A track or category is a small square swatch in its core colour beside an Off White label, never a coloured label on its own.

## Typography

**Display Font:** Google Sans (with system-ui, -apple-system, sans-serif)
**Body Font:** Google Sans
**Data Font:** Google Sans Code (with Roboto Mono, monospace)

**Character:** One family doing all the work through weight and tracking: bold, tightly tracked headings against relaxed regular body. Both faces are self-hosted variable files covering 400 to 700, and there are no italic faces.

### Hierarchy
- **Display** (700, about 2.75rem to 5.5rem, line height 1, tracking -0.035em to -0.04em): one per page, the hero or stage heading, often broken onto two lines by hand ("Share what / you know.").
- **Headline** (700, clamp(1.75rem, 3.5vw, 2.5rem), 1.1, -0.03em): section titles; the `/speak` step headings use the same voice a step smaller (up to 2.25rem, -0.025em).
- **Title** (700, about 1rem to 1.2rem, -0.01em to -0.02em): small headings such as talk titles, radio option names, "What happens next" and the success title.
- **Body** (400, 1rem, 1.55 to 1.7): ledes and running text, kept to 40ch to 62ch.
- **Body small** (400, 0.85rem to 0.9rem, 1.5 to 1.6): secondary copy, notes, error text.
- **Label** (700, 0.825rem): form labels; hints under them are 400 at 0.78rem in Muted Grey.
- **Nav** (500, 1rem): header links; 700 at 1.75rem in the phone menu.
- **Data** (Google Sans Code 400, 0.72rem to 0.8rem, tabular figures): step numbers, the "what happens next" numerals, session times, counts.

### Named Rules
**The Code-Is-Data Rule.** Google Sans Code sets times, numbers and counts only. Names, headings, labels and sentences are Google Sans.

**The Three Weights Rule.** Only 400, 500 and 700 exist. Headings and actions are 700, navigation is 500, everything else is 400.

## Layout

A centred container of 1160px with a fluid gutter (clamp(1.25rem, 5vw, 3rem)) holds every page; the header logo sits on its left edge. Sections stack with clamp(4rem, 7vw, 6rem) of padding and nothing between neighbours: the padding is the separation. Content reads in one column at 38rem to 62ch.

The header is fixed at 92px. Page heroes share one height, min(75svh, 740px), dropping to min(68svh, 580px) under 700px; the homepage hero is the one deliberate exception and runs taller on large screens. Anchors and focus scroll clear of the header through `scroll-padding-top`.

`/speak` splits at 960px into two equal columns: a sticky full-height photo stage (min 640px) whose caption starts on the container's left edge, and a scrolling form panel capped at 38rem. Below 960px the stage becomes a short band at the top that scrolls away, and on any width a step change brings the new step's heading back just under the sticky step indicator. The form steps by 2rem; fields inside a step by 1.5rem; a label, hint, control and error stack by 0.4rem. Paired fields sit side by side from 560px; radio cards sit two across from 420px.

The navigation collapses to a full-screen menu below 861px (a 44px toggle, links at 1.75rem, the join button anchored to the bottom).

## Elevation & Depth

Depth comes from tone and photography, not shadow. Surfaces step from Ink (#141414) through the page (#1e1e1e) to Surface (#272727) and Raised Surface (#303030); hairlines at 10% white outline cards; sections are separated by space alone. Photographs carry the real depth, kept rich by the shared hero filter (contrast(1.25) saturate(1.1) brightness(0.68)) and darkened further by bottom-weighted scrims of Ink so type always sits on the dark end.

### Shadow Vocabulary
- **Button rest** (`0 1px 2px rgba(0, 0, 0, 0.35)`): the solid primary button.
- **Button lift** (`0 6px 16px rgba(0, 0, 0, 0.4)`): primary button hover, paired with a 1px rise.
- **Popover** (`0 10px 30px rgba(0, 0, 0, 0.45)`): the formatting tooltip.
- **Selection glow** (`0 0 0 3px rgba(66, 133, 244, 0.12)`): a focused field or a selected radio card.

### Named Rules
**The Spacing-Not-Rules Rule.** Nothing on the site is separated by a divider line: sections, list rows (events, get-involved links, Code of Conduct principles), the footer and the stage talks on `/speak` are set apart by space alone, and an aside takes a 4% white fill. Three rules are kept because each does a job: the fixed header's bottom hairline (the page scrolls under a header of the same colour), the DevFest FAQ's disclosure rows (they mark where each tap target starts), and the 3px step-progress bars on `/speak`.

**The Neutral Lift Rule.** Shadows are black and neutral, never a coloured glow. The only blue halo is the 12% selection ring on a focused or chosen control.

## Shapes

Two shapes do almost all the work: the full pill (buttons, month chips) and the soft rectangle (fields at 10px, radio cards at 12px, cards and team-card hover wells at 16px). Focus outlines round to 4px; the track swatch is a 10px square at 2px. Circles are kept for avatars and the numbered "what happens next" markers. Borders are 1px hairlines on containers and 1.5px on controls you choose (radio cards, chips, the ghost button). On `/speak`, set-aside text such as the example abstract sits in a faint fill (4% white, 10px radius) rather than behind a rule.

## Components

### Buttons
Confident pills that lift slightly under the pointer.
- **Shape:** full pill (100px radius), Google Sans 700, line height 1, optional 16px arrow icon after the label.
- **Primary:** Google Blue fill, white label, button-rest shadow. Sizes: small (0.6em 1.4em, 0.825rem; the header's join button runs 0.95rem), large (0.78em 1.8em, 1rem), and the 48px step button on `/speak` (0.75em 1.75em, 1rem).
- **Hover / Focus:** rises 1px and takes the button-lift shadow; returns on press. Focus is the site-wide 3px Light Blue outline at a 3px offset.
- **Ghost:** transparent with a 1.5px 20%-white border and Off White label; on hover the border turns Off White over a 4% white wash. Used for Back on `/speak`.
- **Dark:** Off White fill with dark On Accent text, turning pure white on hover. Used for the DevFest call to action in the homepage's DevFest band and on `/devfest`.
- **Phones:** under 560px the step buttons stretch to share the row.

### Chips
- **Month chip:** a 44px pill on Surface with a 1.5px soft border and Soft Grey 700 label. Hover tints the border blue at 40%. Checked: Google Blue border, 15% blue fill, Off White label. The checkbox is invisible and fills the chip, so the chip is the control; keyboard focus shows the 3px ring on the chip.

### Cards / Containers
- **Corner Style:** 16px (card), 14px on the `/speak` success panel.
- **Background:** Surface on the page, with a 1px hairline outline.
- **Shadow Strategy:** flat at rest; event cards rise 3px on hover.
- **Internal Padding:** 1.75rem on event cards, 2rem on the success panel.

### Inputs / Fields
- **Style:** Surface fill, 1px border at 22% white, 10px radius, 1rem Google Sans in Body Grey, placeholder in Muted Grey, Light Blue caret. Textareas resize vertically at 1.65 line height.
- **Hover:** the border firms to 36% white.
- **Focus:** Google Blue border with the 12% selection glow.
- **Error:** Light Red border, with the message in Light Red 0.85rem directly under the field (empty and hidden until there is a problem).
- **Field anatomy:** label (700, 0.825rem, Off White, with a Light Red asterisk or a Muted "(optional)"), hint, control, error.

### Radio cards
- A whole option as a 12px card on Surface with a 1.5px soft border and 1.125rem by 1.25rem padding: an 18px custom radio, the option name (700, 1rem, Off White) and a Muted line under it. Hover tints the border blue at 40%; checked gives a Google Blue border and the selection glow, and the radio fills blue with an inset Surface ring.

### Navigation
- **Header:** fixed, 92px, logo left (33px tall, 26px on phones), links right at 500 weight in Body Grey stepping to Off White on hover and for the current page, then the small primary join button. Over a page marked as the hero it is transparent with no rule and fills in with Black 02 and a hairline once about 30% of the hero has scrolled away; without JavaScript it stays solid.
- **Phone menu:** below 861px, a full-screen Black 02 panel under the header that fades and slides in over 0.22s, its items staggering in by 40ms, links at 700 and 1.75rem separated by space, the join button pinned to the bottom. Escape closes it and returns focus to the toggle.

### Step indicator (`/speak`)
Three equal tabs, each a 3px top rule over a mono step number and its name. Upcoming steps: 15% white rule, Muted label. Done: Light Blue rule at 55%, Soft Grey label. Current: Google Blue rule, Off White label at 700. It sticks under the header while a step scrolls, on a Black 02 fill that fades out over its last 1rem, and the page keeps focused fields clear of it with scroll padding.

### Sticky button bar (`/speak`)
While the form is stepped, Back and Next ride the bottom of the window: no rule on top, only a fill that fades in from transparent to the page colour over its first 1.25rem so the step slides under it, safe-area padding underneath, Back on the left and the way forward pushed right, with the draft status on its own line beneath.

### Photo stage (`/speak`, signature)
A sticky, full-height photograph holding one event photo per step under the shared hero filter and a scrim that is dark behind the header, clear through the middle and heavy at the foot. The caption (display heading, lede, and real DevFest Sydney 2026 talks as titled links, separated by a 0.9rem gap rather than rules) sits in the lower third. Changing step crossfades the photo (opacity 0.7s, ease-out-expo) while the arriving photo settles from 1.06 scale and an 8px blur into focus (1.4s and 0.9s), the talk titles swap in place after a 0.15s delay, and the step panel rises 14px into view over 0.5s.

## Do's and Don'ts

### Do:
- **Do** open a page on a real GDG Sydney photograph under the shared hero filter (contrast(1.25) saturate(1.1) brightness(0.68)) and a bottom-weighted Ink scrim, and mark it as the hero so the header goes see-through over it.
- **Do** use the 300 tints (#8ab4f8, #81c995, #fdd663, #f28b82) for any coloured text, link or ring, and the core colours for fills, borders and marks.
- **Do** keep every interactive target at least 44px tall, and show focus with the site-wide 3px Light Blue outline at a 3px offset.
- **Do** put errors under their field in Light Red, set `aria-invalid` and move focus to the first one.
- **Do** separate blocks with space, not divider rules; the header edge, the FAQ rows and the step-progress bars are the only rules on the site.
- **Do** keep content within 38rem to 62ch and step spacing on 0.4rem, 1.5rem, 2rem and 2.75rem.
- **Do** keep state transitions at 0.15s to 0.25s and drop every animation to an instant change under reduced motion.

### Don't:
- **Don't** set coloured text in the core blue, red or yellow on the dark page; they fail AA as small text.
- **Don't** use a light theme or a light page section; the site is dark only.
- **Don't** use italics or weights other than 400, 500 and 700.
- **Don't** set names, headings or sentences in Google Sans Code.
- **Don't** add coloured glows or decorative shadows; lift is neutral black.
- **Don't** alter, recolour or place the logo on a background the brand guide does not allow; without the dark-background logo it sits on an Off White chip.
- **Don't** use stock or invented imagery, quotes or figures; show real rooms, real talks and what Bevy reports.
