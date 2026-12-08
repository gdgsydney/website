// Short links that send people elsewhere. Each one is a page (src/pages/[redirect].astro),
// not a firebase.json redirect, so Google Analytics can count the visit before the hop.
// A firebase.json redirect with the same source would win and skip the count.
//
// `label` is the redirect page's heading: name what the visitor is about to get, in a few
// words. The destination's domain is shown under it automatically.
export interface Redirect {
  url: string;
  label: string;
}

export const redirects: Record<string, Redirect> = {
  // Google Cloud credits for the 1 Dec 2026 meetup.
  '1-dec': {
    url: 'https://g.dev/credits/promo-8850d53400fc95a8',
    label: 'Google Cloud credits',
  },
  // Google Cloud credits from DevFest (Carbon and Antigravity).
  credits: {
    url: 'https://g.dev/credits/gdg-sydney-devfest-carbon-antigravity',
    label: 'Google Cloud credits',
  },
};
