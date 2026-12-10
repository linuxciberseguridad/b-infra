import { MetadataRoute } from 'next';
import { FEATURE_MODULES, INDUSTRIES_DATA } from '@/lib/bwp-catalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL || 'https://bwp-infradesign.com';
  const now = new Date();

  const staticRoutes = [
    '',
    '/product',
    '/features',
    '/industries',
    '/showcase',
    '/pricing',
    '/downloads',
    '/docs',
    '/release-notes',
    '/support',
    '/contact',
    '/about',
    '/privacy',
    '/terms',
    '/eula',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const featureRoutes = FEATURE_MODULES.map((m) => ({
    url: `${baseUrl}/features/${m.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const industryRoutes = INDUSTRIES_DATA.map((i) => ({
    url: `${baseUrl}/industries/${i.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...featureRoutes, ...industryRoutes];
}
