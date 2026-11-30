# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Developers and builders in Sydney** who come to GDG Sydney meetups and DevFest Sydney: professional engineers, plus product managers, designers and founders building with AI and no-code tools.
- **People thinking about giving a talk**, many of whom have never spoken before. They arrive at `/speak` from a meetup, a social post or the footer, usually on a phone, and need to believe a talk from them is wanted before they will fill in a form.
- **Returning speakers**, who propose again and manage proposals in the speaker portal on the back office (app.gdgsydney.com/speaker).
- **AI agents** acting for a person: they read `/llms.txt` and `/speak.md`, or use the `/speak` page's WebMCP tool.

## Product Purpose

gdgsydney.com is the public site of Google Developer Group Sydney, a volunteer-run community group in the global Google Developer Groups network. It tells people about monthly meetups (listed live from Bevy), the organising team, how to give a talk, Starter Guides, and DevFest Sydney, the yearly conference (the 2026 edition is archived on the site).

Success for `/speak`: more and better meetup proposals, especially from first-time speakers, sent without friction from a phone.

## Positioning

A local, volunteer-run community where anyone, first-timers included, can speak to a room of Sydney developers. It is independently run and not an official Google product or service.

## Operating Context

- Static Astro site on Firebase Hosting, dark only. Live data (events, team, partners) comes from Bevy in the browser; DevFest 2026 is a frozen snapshot in `src/data/devfest-2026.json`.
- The `/speak` form posts to `/api/submit-meetup-proposal` on the back office (repo devfest-sydney), which validates, stores and emails a confirmation. Organisers reply within a week.
- Meetups are planned for the first Wednesday evening of each month. The current call covers February to June 2027 (no January meetup); dates are not set yet.

## Capabilities and Constraints

- Proposal fields are fixed by the API: title, format (standard talk 20 to 30 minutes, or workshop 60 to 90 minutes), abstract (a small Markdown subset), target audience, name, email, optional link, bio, optional speaking experience, optional months, optional notes, plus a honeypot. A change to the fields means updating the WebMCP tool schema and `src/lib/proposalInstructions.ts`.
- Drafts are kept in the browser; validation errors show under each field.
- Rate limits: 3 proposals per address a day, 20 site-wide an hour.
- No server on this site; no Firebase credentials.

## Brand Commitments

- Name: Google Developer Group Sydney on first use, then GDG Sydney. Tagline **Learn. Build. Connect.**
- Google Sans (400, 500, 700) and Google Sans Code, self-hosted. No italics.
- Google's core colours (blue, green, yellow `#f9ab00`, red) on a dark Black 02 page, with text-safe 300 tints for coloured text. See BRANDING.md.
- Copy is plain and friendly, with no em dashes and no claims we can't back up.
- The logo is never altered or recoloured.

## Evidence on Hand

- Photos: `src/assets/speak/hero.jpg` (a speaker at a past event), `public/hero-talk.jpg`, `public/hero-crowd.jpg`, `src/assets/devfest/photos/hero.jpg`, `src/assets/coc/hero.jpg`.
- Real talks and speakers from DevFest Sydney 2026 in `src/data/devfest-2026.json` (23 speakers, titles, formats, photos).
- No speaker quotes or testimonials. No figures beyond what Bevy reports live. Do not invent either.

## Product Principles

1. Make a first-time speaker feel wanted before asking anything of them.
2. Ask only what organisers need, in the order a speaker thinks: the idea first, then the person.
3. Show the real community (real talks, real rooms) rather than describing it.
4. Every way in (form, portal, agent) files the same proposal through the same rules.

## Accessibility & Inclusion

WCAG AA contrast on the dark page; visible focus; errors under the field with `aria-invalid` and focus on the first one; touch targets of at least 44px; works on a phone first.
