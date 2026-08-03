import type { ServiceTime } from '../types/content';

export const serviceTimes: readonly ServiceTime[] = Object.freeze([
  {
    id: 'service-sunday-morning',
    name: 'Sunday Service',
    dayOfWeek: 'Sunday',
    startTime: 'Time to be confirmed',
    timezone: 'Africa/Johannesburg',
    locationName: 'Location to be confirmed',
    addressLines: ['Church address to be confirmed'],
    notes: [
      'Arrival, children’s programme, parking, and accessibility details coming soon.',
    ],
    displayOrder: 1,
  },
]);
