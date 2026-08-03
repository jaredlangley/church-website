import type { NavigationItem } from '../types/content';

export const siteSettings = Object.freeze({
  name: 'Your Church Name',
  shortName: 'Church',
  description:
    'A welcoming church community website. Approved church description coming soon.',
  email: 'Contact email to be confirmed',
  phone: 'Contact number to be confirmed',
  address: ['Church address to be confirmed'],
  timezone: 'Africa/Johannesburg',
  placeholder: true,
});

export const primaryNavigation: readonly NavigationItem[] = Object.freeze([
  { label: 'Home', href: '/' },
  { label: 'Plan Your Visit', href: '/plan-your-visit' },
  { label: 'About', href: '/about' },
  { label: 'Ministries', href: '/ministries' },
  { label: 'Sermons', href: '/sermons' },
  { label: 'Events', href: '/events' },
  { label: 'Courses', href: '/courses' },
  { label: 'Service Times', href: '/service-times' },
  { label: 'Contact', href: '/contact' },
]);
