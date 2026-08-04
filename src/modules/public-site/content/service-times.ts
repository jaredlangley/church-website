import type { ServiceTime } from '../types/content';

export const serviceTimes: readonly ServiceTime[] = Object.freeze([
  {
    id: 'service-sunday-morning',
    name: 'Sunday Service',
    dayOfWeek: 'Sunday',
    startTime: '9h00',
    timezone: 'Africa/Johannesburg',
    locationName: 'The Joseph Stone Auditorium',
    addressLines: ['Klipfontein Road, Athlone'],
    notes: [
      'Arrival, children’s programme, parking, and accessibility details coming soon.',
    ],
    displayOrder: 1,
  },
]);
