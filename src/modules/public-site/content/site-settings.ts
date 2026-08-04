import type { NavigationItem } from '../types/content';

export const siteSettings = Object.freeze({
  name: 'Ecclesia Kingdom Community',
  shortName: 'Ecclesia',
  description: 'Prepared for Eternity — on Earth as it is in Heaven.',
  email: 'info@ecclesia.org.za',
  phone: '+27 21 910 4106',
  address: ['The Joseph Stone Auditorium, Klipfontein Road, Athlone'],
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
