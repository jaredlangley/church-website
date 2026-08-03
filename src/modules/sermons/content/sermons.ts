import type { Sermon } from '../types/sermon';

export const sermons: readonly Sermon[] = Object.freeze([
  {
    id: 'sermon-hope',
    slug: 'a-message-of-hope',
    title: 'A Message of Hope',
    summary:
      'Placeholder sermon summary demonstrating the future public sermon archive.',
    speakerLabel: 'Speaker to be confirmed',
    preachedOn: '2026-07-26',
    scriptureReference: 'Scripture reference to be confirmed',
    isPlaceholder: true,
    sections: [
      {
        heading: 'Sermon summary',
        body: [
          'Approved sermon notes and summary will be added before launch. No video or audio integration is included.',
        ],
      },
    ],
  },
  {
    id: 'sermon-community',
    slug: 'life-in-community',
    title: 'Life in Community',
    summary: 'A second placeholder sermon for archive and detail-page testing.',
    speakerLabel: 'Speaker to be confirmed',
    preachedOn: '2026-07-19',
    scriptureReference: 'Scripture reference to be confirmed',
    isPlaceholder: true,
    sections: [
      {
        heading: 'Sermon summary',
        body: ['Approved sermon notes will replace this placeholder content.'],
      },
    ],
  },
]);
