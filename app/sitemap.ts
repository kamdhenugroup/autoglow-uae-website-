import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blogs';
import { getServices } from '@/lib/cms';
import { SITE_URL } from '@/lib/seo';
import { ARABIC } from '@/lib/arabic';

// Rebuild the sitemap at most five minutes after a request sees it as stale.
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;
  const routes: string[] = [
    '',
    '/glanzpro',
    '/about',
    '/contact',
    '/gallery',
    '/reviews',
    '/locations',
    '/locations/dubai',
    '/locations/abu-dhabi',
    '/services',
    '/services/paint-protection-film',
    '/services/ceramic-coating',
    '/services/paint-correction',
    '/services/vinyl-wrapping',
    '/services/window-tinting',
    '/services/full-detailing',
    '/services/interior-restoration',
    '/services/peelable-paint',
    '/services/wheel-repair',
    '/services/glass-repair',
    '/services/body-shop',
    '/services/auto-maintenance',
    '/services/wash',
    '/services/commercial-residential',
    '/blog',
    '/privacy',
    '/terms',
    ...Object.values(ARABIC),
  ];

  // Service pages come from the CMS, so a new service is listed as soon as it is published.
  const services = await getServices();
  if (services.length) {
    const at = routes.indexOf('/services') + 1;
    const known = routes.filter((r) => r.startsWith('/services/'));
    const live = services.map((s) => `/services/${s.slug}`);
    routes.splice(at, known.length, ...live);
  }

  const staticEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === '' || route === '/services' || route === '/glanzpro' || route === '/blog' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route === '/blog' ? 0.95 : route === '/glanzpro' || route.startsWith('/services') ? 0.9 : 0.8,
  }));

  const posts = (await getAllPosts()).filter((post) => !post.noindex);
  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    ...(post.updatedAt || post.date ? { lastModified: new Date(post.updatedAt || post.date).toISOString() } : {}),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticEntries, ...blogEntries];
}
