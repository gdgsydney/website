import type { BevyEvent } from './upcomingEvents';

// Builder Nights: hands-on evenings, a 2027 series. The venue goes to approved attendees
// only, so the site never names it. The source of truth is
// the organisers' "Builder Night Questionnaire" Google Doc (the questionnaire tab and the
// event bio tab). Its notes for organisers are not for applicants and stay off the site.

// A Bevy event is a Builder Night when its title says so ("Vibe Coding Builders Night").
export function isBuilderNight(event: BevyEvent) {
  return /builders?\s*night/i.test(event.title);
}

// The night the page features. Change this for each night: its theme, prize and tools, and
// its Luma page and times. When Bevy lists a Builder Night, the card uses Bevy's date and
// ticket link instead; these are the fallback while Bevy has nothing, and the card stops
// offering Apply once `endsAt` has passed.
export const FEATURED_NIGHT = {
  name: 'Vibe Coding Builders Night',
  applyUrl: 'https://luma.com/yk8z2sv2',
  // The Luma event's API id (evt-…), for its embedded card. On Luma: Share → Embed Event.
  lumaEventId: 'evt-dXZtjIYEimGscVK',
  startsAt: '2027-01-21T06:30:00.000Z', // Thu 21 Jan 2027, 5:30 pm Sydney time
  endsAt: '2027-01-21T09:30:00.000Z', // 8:30 pm
  summary:
    'The first night of the series: an open build night with Antigravity, Google’s agent-first AI development platform. Describe your goal and its agents plan, write, test and iterate on the code across your project, so you spend less time on boilerplate and more on the idea.',
  prize: {
    name: 'Google Pixel Buds Pro 2',
    for: 'the best build of the night',
    rules: [
      'Redeem your Google Cloud credit and attach it in the Cloud console.',
      'Build with Antigravity during the night.',
    ],
    optional: 'Antigravity is optional if you aren’t going for the prize.',
  },
};

// The application questions that decide who gets a seat, with what a good answer looks
// like. They match the questionnaire's wording, so a change to the Luma questions means a
// change here.
export const KEY_QUESTIONS: { question: string; advice: string; optional?: boolean }[] = [
  {
    question: 'What will you work on?',
    advice: 'Name the project in two or three sentences: what it is, and what you’re building it with.',
  },
  {
    question: 'Where is it at today?',
    advice: 'An idea, just started, partly built, or already working and you want to take it further. Every stage is welcome.',
  },
  {
    question: 'What would you like to leave with?',
    advice: 'A concrete goal for the night, like “sign-in working” rather than “learn Firebase”.',
  },
  {
    question: 'Where would you like help from our GDE mentors?',
    advice: 'A line or two. We use it to match mentors to people.',
    optional: true,
  },
];

// Everything else the application asks, in one line.
export const BASICS =
  'Plus the basics: your name and email, a LinkedIn or GitHub profile, what you do, whether you’ve been to a GDG Sydney event before, whether you’ll bring a laptop, and any dietary or accessibility needs.';

// The featured night's Luma link, tagged so site clicks can be told apart, or null once the
// night is over.
export function featuredApplyUrl(now = new Date()): string | null {
  if (now >= new Date(FEATURED_NIGHT.endsAt)) return null;
  const url = new URL(FEATURED_NIGHT.applyUrl);
  url.searchParams.set('utm_source', 'gdgsydney.com');
  return url.toString();
}
