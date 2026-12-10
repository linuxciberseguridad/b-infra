import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.APP_URL || 'https://bwp-infradesign.com';
  return {
    rules: {
      userAgent: '*',
      allow: [
        '/',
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
      ],
      disallow: ['/admin', '/account', '/api/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
