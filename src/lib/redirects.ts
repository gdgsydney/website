// Short links that send people elsewhere. Each one is a page (src/pages/[redirect].astro),
// not a firebase.json redirect, so Google Analytics can count the visit before the hop.
// A firebase.json redirect with the same source would win and skip the count.
export const redirects: Record<string, string> = {
  // Google Cloud credits for the 1 Dec 2026 meetup.
  '1-dec': 'https://g.dev/credits/promo-8850d53400fc95a8',
  // Google Cloud credits from DevFest (Carbon and Antigravity).
  credits: 'https://g.dev/credits/gdg-sydney-devfest-carbon-antigravity',
};
