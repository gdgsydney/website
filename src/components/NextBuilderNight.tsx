import { useEffect, useState } from 'react';
import {
  formatEventDate,
  formatEventTime,
  loadUpcomingEvents,
  rsvpUrl,
  venueLabel,
  type BevyEvent,
} from '../lib/upcomingEvents';
import { FEATURED_NIGHT, SEATS, isBuilderNight } from '../lib/builderNights';

// The /builder-nights hero card: the next Builder Night from Bevy, with Apply going to its
// ticket link (Luma). Until one is scheduled, or when Bevy can't be reached, it names the
// featured night and points at the community page, where dates go up first. Every state
// keeps the same shape, so the hero doesn't jump when Bevy answers.

const COMMUNITY_URL = 'https://gdg.community.dev/gdg-sydney/';

type State = { status: 'loading' } | { status: 'none' } | { status: 'next'; event: BevyEvent };

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const seatsNote = (
  <p className="night-card-note">
    <span className="night-card-num">{SEATS}</span> seats, picked from applications
  </p>
);

// `actionOnly` renders just the button and the seats line, for the page's closing section.
export default function NextBuilderNight({ actionOnly = false }: { actionOnly?: boolean }) {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    loadUpcomingEvents().then(result => {
      if (cancelled) return;
      const event = result.ok ? result.events.find(isBuilderNight) : undefined;
      setState(event ? { status: 'next', event } : { status: 'none' });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (actionOnly) {
    const next = state.status === 'next' ? state.event : null;
    return (
      <div className="night-close-action">
        <a
          href={next ? rsvpUrl(next) : COMMUNITY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-lg"
        >
          {next ? 'Apply for a seat' : 'Join to hear when it opens'}
          {next && <span className="sr-only"> at {next.title}</span>}
          <Arrow />
        </a>
        {seatsNote}
      </div>
    );
  }

  if (state.status === 'next') {
    const { event } = state;
    const venue = venueLabel(event);
    return (
      <div className="night-card" aria-live="polite">
        <h2 className="night-card-title">{event.title}</h2>
        <p className="night-card-when">
          <time dateTime={event.start_date}>
            {formatEventDate(event.start_date)}, {formatEventTime(event.start_date)}
          </time>
          {venue && <span className="night-card-venue">{venue}</span>}
        </p>
        <a href={rsvpUrl(event)} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg night-card-action">
          Apply for a seat<span className="sr-only"> at {event.title}</span>
          <Arrow />
        </a>
        {seatsNote}
      </div>
    );
  }

  // Loading and "nothing scheduled" share the featured night's name, so only the date line
  // and the button change when Bevy answers.
  const loading = state.status === 'loading';
  return (
    <div className="night-card" aria-live="polite" aria-busy={loading}>
      <h2 className="night-card-title">{FEATURED_NIGHT.name}</h2>
      {loading ? (
        <p className="night-card-when">
          <span className="skeleton night-card-skeleton" aria-hidden="true" />
          <span className="sr-only">Checking for the date</span>
        </p>
      ) : (
        <p className="night-card-when night-card-when--quiet">
          Date coming soon. It goes up on our community page first.
        </p>
      )}
      <a
        href={COMMUNITY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary btn-lg night-card-action"
      >
        Join to hear when it opens
        <Arrow />
      </a>
      {seatsNote}
    </div>
  );
}
