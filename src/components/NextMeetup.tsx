import { useEffect, useState } from 'react';
import {
  formatEventDate,
  formatEventTime,
  loadUpcomingEvents,
  rsvpUrl,
  venueLabel,
  type BevyEvent,
} from '../lib/upcomingEvents';

// The hero's main action: the next meetup, with RSVP, and Join the community beside it.
// It holds the same height in every state, so the hero never jumps when Bevy answers. With
// nothing scheduled, or Bevy down, Join becomes the main button and the line points at the
// community page instead. Join is in the server render too, so it works without JavaScript.

const COMMUNITY_URL = 'https://gdg.community.dev/gdg-sydney/';

type State = { status: 'loading' } | { status: 'none' } | { status: 'next'; event: BevyEvent };

function JoinButton({ primary }: { primary: boolean }) {
  return (
    <a
      href={COMMUNITY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-lg ${primary ? 'btn-primary' : 'btn-ghost'}`}
    >
      Join the community
    </a>
  );
}

export default function NextMeetup() {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    loadUpcomingEvents().then(result => {
      if (cancelled) return;
      const event = result.ok ? result.events[0] : undefined;
      setState(event ? { status: 'next', event } : { status: 'none' });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (state.status === 'loading') {
    return (
      <div className="next-meetup">
        <span className="skeleton skeleton-next-title" aria-hidden="true" />
        <span className="skeleton skeleton-next-when" aria-hidden="true" />
        <div className="next-meetup-actions">
          <span className="skeleton skeleton-next-rsvp" aria-hidden="true" />
          <JoinButton primary={false} />
        </div>
      </div>
    );
  }

  if (state.status === 'none') {
    return (
      <div className="next-meetup">
        <a href="#events" className="next-meetup-line--quiet">
          The next meetup date goes up on our community page first
        </a>
        <div className="next-meetup-actions">
          <JoinButton primary />
        </div>
      </div>
    );
  }

  const { event } = state;
  const venue = venueLabel(event, true);
  return (
    <div className="next-meetup">
      <a href="#events" className="next-meetup-title">{event.title}</a>
      <p className="next-meetup-when">
        Next up on{' '}
        <time className="next-meetup-date" dateTime={event.start_date}>
          {formatEventDate(event.start_date, 'short')}, {formatEventTime(event.start_date)}
        </time>
        {venue && <> · {venue}</>}
      </p>
      <div className="next-meetup-actions">
        <a href={rsvpUrl(event)} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
          RSVP<span className="sr-only"> to {event.title}</span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14" aria-hidden="true">
            <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <JoinButton primary={false} />
      </div>
    </div>
  );
}
