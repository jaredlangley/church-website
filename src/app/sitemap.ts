import type { MetadataRoute } from 'next';
import { events } from '@/modules/events';
import { courses } from '@/modules/learning';
import { ministries } from '@/modules/public-site';
import { sermons } from '@/modules/sermons';

const origin = 'https://church.example';
const staticRoutes = [
  '',
  '/plan-your-visit',
  '/about',
  '/ministries',
  '/sermons',
  '/events',
  '/courses',
  '/service-times',
  '/contact',
];
export default function sitemap(): MetadataRoute.Sitemap {
  const dynamicRoutes = [
    ...ministries.map((item) => `/ministries/${item.slug}`),
    ...sermons.map((item) => `/sermons/${item.slug}`),
    ...events.map((item) => `/events/${item.slug}`),
    ...courses.map((item) => `/courses/${item.slug}`),
  ];
  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${origin}${route}`,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.7,
  }));
}
