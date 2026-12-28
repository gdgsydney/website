import { formattingRulePhrases } from './formattingPrompt';

// Instructions for AI agents helping someone propose a talk, served as /speak.md (the
// llmstxt.org convention of a page's markdown at its URL plus .md). /llms.txt summarises
// this and links here, so the field list lives in one place.
//
// Agents prepare or fill in the form; the person sends it. So this doesn't give the endpoint,
// which refuses requests from outside a browser anyway (devfest-sydney's
// src/app/api/submit-meetup-proposal). The daily limit below lives in that repo too, in
// src/lib/meetupProposalLimits.ts; keep it in step. The fields and length limits match the
// form, the WebMCP tool in speak.astro and devfest-sydney's src/lib/meetupProposalLabels.ts.

export function proposalInstructions(url: (path: string) => string): string {
  return `# Propose a talk at GDG Sydney

> How an AI agent can help someone propose a talk or workshop at a Google Developer Group Sydney monthly meetup. Agents can fill in the form; the person sends it. The form is at ${url('/speak')}; the rest of the site is described in ${url('/llms.txt')}.

GDG Sydney welcomes talks and workshops for its monthly meetups from anyone, including first-time speakers, and the topic doesn't have to be a Google product. Organisers reply within a week.

## Conditions

- Don't send the proposal. The person checks every field and presses Send themselves.
- Use their real name and email. The confirmation email goes to that address, and organisers reply to it.
- Use their own words and details. Ask for anything you don't know, and don't invent experience or credentials.
- Prepare one proposal per talk. Each email address can send 3 a day.

## In a browser

Open ${url('/speak')}. If the browser supports WebMCP, the page offers a \`fill_talk_proposal\` tool with the fields below, which fills in the form without sending it. Otherwise, fill in the form's three steps. Either way, stop before "Send my proposal" and ask the person to check each step and send it.

## Without a browser

Give the person each answer under its label on the form, in the order below, and ask them to paste the answers in at ${url('/speak')} and send it. There's no API for agents to send proposals.

## Fields

Each field is listed by its label on the form, then its name in the WebMCP tool.

Step 1, Your talk:

- **Title** (\`talkTitle\`): required, up to 200 characters
- **Format** (\`format\`): required. \`standard\` (a 20 to 30 minute talk) or \`workshop\` (a 60 to 90 minute hands-on session)
- **Abstract** (\`abstract\`): required, up to 2000 characters. What attendees will learn and what problem it solves; 2 to 4 sentences is ideal
- **Target audience** (\`audience\`): required, up to 1000 characters. Who will get the most out of it, and what experience they need

Step 2, About you:

- **Full name** (\`name\`): required, up to 120 characters
- **Email** (\`email\`): required, up to 254 characters
- **LinkedIn or website** (\`profileUrl\`): optional, up to 300 characters. Can leave out \`https://\`
- **Speaker bio** (\`bio\`): required, up to 2000 characters. A few sentences about the speaker
- **Speaking experience** (\`speakingExperience\`): optional, up to 1000 characters

Step 3, Anything else:

- **Which months could you present in?** (\`availableMonths\`, or \`availableAnyMonth\` if any of them works): optional, from February to June 2027 (there's no January meetup). The tool takes months as \`YYYY-MM\`. Meetups are planned for the first Wednesday evening of each month; dates aren't set yet, so include every month that could work
- **Notes for the organisers** (\`notes\`): optional, up to 1000 characters. Timing constraints, AV needs, a co-presenter

The abstract, target audience, bio, speaking experience and notes take light formatting: ${formattingRulePhrases((syntax) => `\`${syntax}\``).join(', ')}.

## After it's sent

The speaker gets a confirmation email, and an organiser replies within a week. They can follow or edit the proposal at https://app.gdgsydney.com/speaker/sign-in. If the form won't send, they can email hello@gdgsydney.com.
`;
}

// The prompt the /speak page offers to copy into the person's own AI agent. It asks the agent
// to fill in the person's talk, not to write one (organisers want the speaker's own voice, and
// a drafting prompt would be used to mass-produce proposals) and not to send it, and points at
// /speak.md for the rest.
export function agentPrompt(url: (path: string) => string): string {
  return (
    `I'd like to propose a talk at a GDG Sydney meetup. Follow the instructions at ${url('/speak.md')} to help me fill in the form at ${url('/speak')}. ` +
    "Use my own words and details: ask me for anything you don't know instead of making it up. " +
    "Don't send it: I'll check it and press Send myself."
  );
}
