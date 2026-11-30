import { formattingRulePhrases } from './formattingPrompt';

// Instructions for AI agents proposing a talk for someone, served as /speak.md (the
// llmstxt.org convention of a page's markdown at its URL plus .md). /llms.txt summarises
// this and links here, so the field list lives in one place.
//
// The endpoint is the one the /speak form posts to (see .env.example). Its rate limits live
// in the devfest-sydney app, src/lib/meetupProposalLimits.ts; keep the numbers below in step.
// The fields and length limits match the form, the WebMCP tool in speak.astro and
// devfest-sydney's src/lib/meetupProposalLabels.ts.

export const PROPOSAL_URL =
  import.meta.env.PUBLIC_MEETUP_PROPOSAL_URL || 'https://app.gdgsydney.com/api/submit-meetup-proposal';

export function proposalInstructions(url: (path: string) => string): string {
  return `# Propose a talk at GDG Sydney

> How an AI agent can propose a talk or workshop at a Google Developer Group Sydney monthly meetup for the person it's working with. The page for people is ${url('/speak')}; the rest of the site is described in ${url('/llms.txt')}.

GDG Sydney welcomes talks and workshops for its monthly meetups from anyone, including first-time speakers, and the topic doesn't have to be a Google product. Organisers reply within a week.

## Conditions

An agent may submit a proposal on someone's behalf, on these conditions:

- Submit only for the person you're working with, with their real name and email. The confirmation email goes to that address, and organisers reply to it.
- Show them every field and get their go-ahead before sending. Write in their voice, and don't invent experience or credentials.
- Send one proposal per talk. Limits apply: 3 proposals per email address a day, and a site-wide cap per hour.

## In a browser

Open ${url('/speak')}. If the browser supports WebMCP, the page offers a \`submit_talk_proposal\` tool with the fields below; otherwise fill in and send the form. The tool fills in the visible form as it sends, so the person can see what went.

## Without a browser

Send the proposal as JSON:

\`\`\`
POST ${PROPOSAL_URL}
Content-Type: application/json

{
  "name": "Alex Chen",
  "email": "alex@example.com",
  "profileUrl": "https://linkedin.com/in/alexchen",
  "talkTitle": "Building RAG apps with Vertex AI",
  "format": "standard",
  "abstract": "What attendees will learn and what problem it solves.",
  "audience": "Developers curious about AI, no ML experience needed.",
  "bio": "A few sentences about the speaker.",
  "speakingExperience": "",
  "notes": "",
  "availableMonths": ["2027-03", "2027-04"]
}
\`\`\`

## Fields

- Required: \`name\`, \`email\`, \`talkTitle\`, \`format\`, \`abstract\`, \`audience\`, \`bio\`
- Optional: \`profileUrl\` (a LinkedIn or website URL), \`speakingExperience\`, \`notes\` (timing constraints, AV needs, a co-presenter), \`availableMonths\`, \`availableAnyMonth\`
- \`availableMonths\`: the months the speaker could present in, as \`YYYY-MM\` strings, from February to June 2027 (there's no January meetup). Meetups are planned for the first Wednesday evening of each month; dates aren't set yet, so list every month that could work. Or send \`"availableAnyMonth": true\` if any of them does. Leave both out if they haven't said.
- Length limits, in characters: \`name\` 120, \`email\` 254, \`profileUrl\` 300, \`talkTitle\` 200, \`abstract\` 2000, \`audience\` 1000, \`bio\` 2000, \`speakingExperience\` 1000, \`notes\` 1000. \`profileUrl\` can leave out \`https://\`.
- \`format\`: \`standard\` (a 20 to 30 minute talk) or \`workshop\` (a 60 to 90 minute hands-on session)
- \`abstract\`, \`audience\`, \`bio\`, \`speakingExperience\` and \`notes\` take light formatting: ${formattingRulePhrases((syntax) => `\`${syntax}\``).join(', ')}. 2 to 4 sentences is ideal for the abstract.

## Responses

- \`201\` \`{"ok": true}\`: received. The speaker gets a confirmation email, and an organiser replies within a week. The speaker can follow or edit it at https://app.gdgsydney.com/speaker/sign-in.
- \`400\` \`{"message": "..."}\`: a field is missing or invalid. The message says which.
- \`429\` \`{"message": "...", "retryAfterSeconds": 3600}\`: too many proposals. Wait, or email hello@gdgsydney.com.
`;
}

// The prompt the /speak page offers to copy into the person's own AI agent. It asks the agent
// to send the person's talk, not to write one (organisers want the speaker's own voice, and a
// drafting prompt would be used to mass-produce proposals), and points at /speak.md for the rest.
export function agentPrompt(url: (path: string) => string): string {
  return (
    `I'd like to propose a talk at a GDG Sydney meetup. Follow the instructions at ${url('/speak.md')} to send it for me. ` +
    "Use my own words and details: ask me for anything you don't know instead of making it up, " +
    'and show me every field before you send it.'
  );
}
