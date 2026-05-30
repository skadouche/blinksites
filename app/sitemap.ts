import type { MetadataRoute } from 'next';
import { DEMO_SLUGS } from '@/lib/demos';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://blinksites.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...DEMO_SLUGS.map(slug => ({
      url: `${SITE_URL}/work/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7
    }))
  ];
}
