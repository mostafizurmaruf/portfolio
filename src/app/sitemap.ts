import type { MetadataRoute } from 'next';
import { getProjects } from '@/lib/data';
import { siteUrl } from '@/data/site';

// Projects are edited from /settings, so build the sitemap from the database per request.
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const home: MetadataRoute.Sitemap[number] = {
    url: siteUrl,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 1,
  };

  try {
    const projects = await getProjects();
    return [
      home,
      { url: `${siteUrl}/projects`, changeFrequency: 'monthly', priority: 0.9 },
      ...projects.map((p) => ({
        url: `${siteUrl}/projects/${p.slug}`,
        changeFrequency: 'yearly' as const,
        priority: 0.8,
      })),
    ];
  } catch {
    // DB unavailable — still serve a valid sitemap with the home page.
    return [home];
  }
}
