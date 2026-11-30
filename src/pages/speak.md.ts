import type { APIRoute } from 'astro';
import { proposalInstructions } from '../lib/proposalInstructions';

// Built into dist/speak.md: the /speak page's instructions for AI agents, in markdown.
// See src/lib/proposalInstructions.ts.

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://gdgsydney.com');
  const body = proposalInstructions((path) => new URL(path, base).href);
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
