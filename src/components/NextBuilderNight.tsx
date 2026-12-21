import { useEffect, useState } from 'react';
import {
  formatEventDate,
  formatEventTime,
  loadUpcomingEvents,
  rsvpUrl,
  venueLabel,
} from '../lib/upcomingEvents';
import { FEATURED_NIGHT, featuredApplyUrl, isBuilderNight } from '../lib/builderNights';

// The /builder-nights hero card, and the closing section's button: the next Builder Night,
// with Apply going to its Luma page. A Builder Night listed on Bevy wins, with Bevy's date
// and ticket link. Otherwise it's the featured night from src/lib/builderNights.ts, which
// is in the server render, so the card and its Apply link work without JavaScript. Once
// that night is over and Bevy has nothing, it points at the community page instead.

const COMMUNITY_URL = 'https://gdg.community.dev/gdg-sydney/';

interface Night {
  title: string;
  startsAt: string;
  venue: string | null;
  applyUrl: string;
}

function featuredNight(): Night | null {
  const applyUrl = featuredApplyUrl();
  if (!applyUrl) return null;
  return { title: FEATURED_NIGHT.name, startsAt: FEATURED_NIGHT.startsAt, venue: FEATURED_NIGHT.venue, applyUrl };
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const seatsNote = <p className="night-card-note">Limited seats, picked from applications</p>;

function ActionLink({ night, className }: { night: Night | null; className: string }) {
  return (
    <a href={night ? night.applyUrl : COMMUNITY_URL} target="_blank" rel="noopener noreferrer" className={className}>
      {night ? 'Apply for a seat' : 'Join to hear when it opens'}
      {night && <span className="sr-only"> at {night.title}</span>}
      <Arrow />
    </a>
  );
}

// `actionOnly` renders just the button and the seats line, for the page's closing section.
export default function NextBuilderNight({ actionOnly = false }: { actionOnly?: boolean }) {
  const [night, setNight] = useState<Night | null>(featuredNight);

  useEffect(() => {
    let cancelled = false;
    // The build may be older than the night: check the featured one against today's date.
    setNight(featuredNight());
    loadUpcomingEvents().then(result => {
      if (cancelled || !result.ok) return;
      const event = result.events.find(isBuilderNight);
      if (event) {
        setNight({ title: event.title, startsAt: event.start_date, venue: venueLabel(event), applyUrl: rsvpUrl(event) });
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (actionOnly) {
    return (
      <div className="night-close-action">
        <ActionLink night={night} className="btn btn-primary btn-lg" />
        {seatsNote}
      </div>
    );
  }

  return (
    <div className="night-card" aria-live="polite">
      <h2 className="night-card-title">{night?.title ?? FEATURED_NIGHT.name}</h2>
      {night ? (
        <p className="night-card-when">
          <time dateTime={night.startsAt}>
            {formatEventDate(night.startsAt)}, {formatEventTime(night.startsAt)}
          </time>
          {night.venue && <span className="night-card-venue">{night.venue}</span>}
        </p>
      ) : (
        <p className="night-card-when night-card-when--quiet">
          The next date goes up on our community page first.
        </p>
      )}
      <ActionLink night={night} className="btn btn-primary btn-lg night-card-action" />
      {seatsNote}
    </div>
  );
}
