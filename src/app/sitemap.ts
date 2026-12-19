import type { MetadataRoute } from 'next';
import { getOpenCalls, getProjects } from '@/lib/orionData';

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.orionyouth.eu'
).replace(/\/$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  const activeUpdatedAt = new Date('2026-11-27');
  const completedUpdatedAt = new Date('2026-10-25');
  const privacyUpdatedAt = new Date('2026-11-25');

  const staticRoutes: Array<{
    path: string;
    lastModified: Date;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '', lastModified: activeUpdatedAt, changeFrequency: 'weekly', priority: 1.0 },
    { path: '/about', lastModified: activeUpdatedAt, changeFrequency: 'monthly', priority: 0.8 },
    { path: '/open-calls', lastModified: activeUpdatedAt, changeFrequency: 'weekly', priority: 0.9 },
    { path: '/open-calls/the-financial-blueprint/infopack', lastModified: activeUpdatedAt, changeFrequency: 'weekly', priority: 0.9 },
    { path: '/projects', lastModified: activeUpdatedAt, changeFrequency: 'monthly', priority: 0.8 },
    { path: '/partners', lastModified: activeUpdatedAt, changeFrequency: 'monthly', priority: 0.8 },
    { path: '/contact', lastModified: activeUpdatedAt, changeFrequency: 'monthly', priority: 0.7 },
    { path: '/terms', lastModified: activeUpdatedAt, changeFrequency: 'yearly', priority: 0.5 },
    { path: '/privacy', lastModified: privacyUpdatedAt, changeFrequency: 'yearly', priority: 0.4 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const callEntries: MetadataRoute.Sitemap = getOpenCalls()
    .filter((call) => call.slug !== 'the-financial-blueprint')
    .map((call) => ({
    url: `${BASE_URL}/open-calls/${call.slug}`,
    lastModified:
      call.slug === 'reforest-romania' || call.status === 'Closed'
        ? completedUpdatedAt
        : activeUpdatedAt,
    changeFrequency: call.status === 'Closed' ? 'yearly' : 'weekly',
    priority: call.status === 'Closed' ? 0.5 : 0.9,
  }));

  const projectEntries: MetadataRoute.Sitemap = getProjects()
    .filter((project) => project.slug !== 'the-financial-blueprint')
    .map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    lastModified:
      project.slug === 'reforest' || project.status === 'Completed'
        ? completedUpdatedAt
        : activeUpdatedAt,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticEntries, ...callEntries, ...projectEntries];
}
