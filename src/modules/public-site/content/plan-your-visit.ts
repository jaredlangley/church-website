import type { VisitSection } from '../types/content';

export const visitSections: readonly VisitSection[] = Object.freeze([
  {
    id: 'what-to-expect',
    heading: 'What to expect',
    summary:
      'A friendly overview of the service and arrival experience will be added after church approval.',
  },
  {
    id: 'parking',
    heading: 'Parking',
    summary:
      'Parking locations, accessible bays, and arrival directions are being confirmed.',
  },
  {
    id: 'children',
    heading: 'Children',
    summary:
      'Approved children’s programme, registration, and safeguarding information is coming soon.',
  },
  {
    id: 'dress-code',
    heading: 'Dress code',
    summary:
      'Practical guidance about what visitors commonly wear will be confirmed before launch.',
  },
  {
    id: 'first-visit',
    heading: 'First visit information',
    summary:
      'A simple first-visit checklist, welcome point, and accessibility guidance is coming soon.',
  },
]);
