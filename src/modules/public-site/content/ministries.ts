import type { Ministry } from '../types/content';

export const ministries: readonly Ministry[] = Object.freeze([
  {
    id: 'ministry-children',
    slug: 'children',
    name: 'Children',
    summary:
      'Placeholder information about ministry for children and families.',
    audienceLabel: 'Children and families',
    meetingInformation: 'Programme details to be confirmed.',
    isFeatured: true,
    sections: [
      {
        heading: 'A welcoming space',
        body: [
          'Approved information about the children’s ministry, safeguarding, and age groups coming soon.',
        ],
      },
      {
        heading: 'What families should know',
        body: [
          'Registration, collection, accessibility, and programme details will be confirmed before launch.',
        ],
      },
    ],
  },
  {
    id: 'ministry-youth',
    slug: 'youth',
    name: 'Youth',
    summary: 'Placeholder information about ministry for young people.',
    audienceLabel: 'Young people',
    meetingInformation: 'Meeting details to be confirmed.',
    isFeatured: true,
    sections: [
      {
        heading: 'Community for young people',
        body: [
          'Approved youth ministry information and age ranges coming soon.',
        ],
      },
      {
        heading: 'How to take part',
        body: [
          'Meeting, safeguarding, and parent or guardian information will be confirmed before launch.',
        ],
      },
    ],
  },
  {
    id: 'ministry-community',
    slug: 'community-care',
    name: 'Community Care',
    summary:
      'Placeholder information about serving and caring for the local community.',
    isFeatured: true,
    sections: [
      {
        heading: 'Serving our community',
        body: [
          'Approved information about community partnerships and support coming soon.',
        ],
      },
      {
        heading: 'Get involved',
        body: [
          'Volunteer requirements and contact information will be confirmed before launch.',
        ],
      },
    ],
  },
]);
