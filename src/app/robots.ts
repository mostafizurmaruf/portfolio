import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/site';

// siteUrl comes from the server's runtime env; prerendering would bake in the build-time fallback.
export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/settings', '/api/'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
