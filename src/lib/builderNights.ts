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

// What the application asks, in the order it asks it. Mirrors the questionnaire, so a change
// to the Luma questions means a change here.
export interface Question {
  text: string;
  required?: boolean;
  choices?: string[];
}

export const APPLICATION: { group: string; questions: Question[] }[] = [
  {
    group: 'About you',
    questions: [
      { text: 'Your name, email and a LinkedIn or GitHub profile', required: true },
      { text: 'What you do: your role and organisation, or what you study', required: true },
    ],
  },
  {
    group: 'What you’ll build',
    questions: [
      { text: 'What you’ll work on, in two or three sentences', required: true },
      {
        text: 'Where it’s at today',
        required: true,
        choices: ['An idea', 'Just started', 'Partly built', 'Already working, and I want to take it further'],
      },
      { text: 'What you’d like to leave with at the end of the night', required: true },
      { text: 'The tools you’ll use, such as Firebase, Android, Flutter, Gemini or Google Cloud' },
    ],
  },
  {
    group: 'Support',
    questions: [
      { text: 'Where you’d like help from our GDE mentors, in a line or two' },
      { text: 'How comfortable you are with those tools', choices: ['New to them', 'Some experience', 'Confident'] },
    ],
  },
  {
    group: 'Logistics',
    questions: [
      {
        text: 'Whether you’ve been to a GDG Sydney event before',
        required: true,
        choices: ['Never', 'Meetups only', 'One Builder Night', 'More than one'],
      },
      { text: 'Whether you’ll bring your own laptop', required: true },
      { text: 'Any dietary or accessibility needs' },
    ],
  },
];

// The featured night's Luma link, tagged so site clicks can be told apart, or null once the
// night is over.
export function featuredApplyUrl(now = new Date()): string | null {
  if (now >= new Date(FEATURED_NIGHT.endsAt)) return null;
  const url = new URL(FEATURED_NIGHT.applyUrl);
  url.searchParams.set('utm_source', 'gdgsydney.com');
  return url.toString();
}

// The two boxes every applicant ticks.
export const AGREEMENT = [
  'Organisers approve each seat, and I’ll tell them if I can no longer come.',
  'I intend to stay for the whole night, with nothing else on at the same time.',
];
