import type { PublicEvent } from '../types/public-event';

export const events: readonly PublicEvent[] = Object.freeze([
  {
    id: 'event-welcome-gathering',
    slug: 'community-welcome-gathering',
    title: 'Community Welcome Gathering',
    summary:
      'Placeholder event showing how an approved public gathering will appear.',
    startsAt: '2026-09-13T10:00:00+02:00',
    endsAt: '2026-09-13T12:00:00+02:00',
    timezone: 'Africa/Johannesburg',
    locationName: 'Location to be confirmed',
    status: 'published',
    isPlaceholder: true,
    sections: [
      {
        heading: 'About this event',
        body: [
          'Approved event details, programme, and attendance information will replace this placeholder.',
        ],
      },
      {
        heading: 'Before you arrive',
        body: [
          'Location, accessibility, parking, and contact information will be confirmed before launch.',
        ],
      },
    ],
  },
  {
    id: 'event-community-evening',
    slug: 'community-evening',
    title: 'Community Evening',
    summary: 'A second placeholder event for list and detail-page testing.',
    startsAt: '2026-10-09T18:30:00+02:00',
    endsAt: '2026-10-09T20:00:00+02:00',
    timezone: 'Africa/Johannesburg',
    locationName: 'Location to be confirmed',
    status: 'published',
    isPlaceholder: true,
    sections: [
      {
        heading: 'Event details',
        body: [
          'Approved event copy will be supplied by the church content owner.',
        ],
      },
    ],
  },
]);
