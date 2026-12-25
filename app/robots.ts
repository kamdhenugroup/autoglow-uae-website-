import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_URL;

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    // the package pages are a separate build on the same domain, with their own sitemap
    sitemap: [`${baseUrl}/sitemap.xml`, `${baseUrl}/packages/sitemap.xml`],
  };
}
