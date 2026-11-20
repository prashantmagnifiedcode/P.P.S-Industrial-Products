import type { MetadataRoute } from 'next';
import { TOOLING_CATEGORIES } from '@/data/toolingData';
import { absoluteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
    { path: '/', priority: 1, changeFrequency: 'weekly' },
    { path: '/inserts', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/tooling', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/er-tools', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/dealership', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/team', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/expo', priority: 0.5, changeFrequency: 'monthly' },
  ];

  const toolingRoutes = Object.keys(TOOLING_CATEGORIES).map((slug) => ({
    path: `/tooling/${slug}`,
    priority: 0.85,
    changeFrequency: 'monthly' as const,
  }));

  return [...staticRoutes, ...toolingRoutes].map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
