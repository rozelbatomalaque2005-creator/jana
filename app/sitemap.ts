import type { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

const rawBaseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.janaabe.com';
const BASE_URL = rawBaseUrl.replace(/\/+$/, '');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/house-for-sale-cebu`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/house-for-sale-consolacion`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/condo-for-rent`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/properties-in-bohol`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
  ];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return staticRoutes;
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data: listings, error } = await supabase
      .from('listings')
      .select('slug, id, title, created_at');

    if (error || !listings || listings.length === 0) {
      return staticRoutes;
    }

    const propertyRoutes: MetadataRoute.Sitemap = listings.map((item) => {
      const slug =
        item.slug ||
        item.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') ||
        String(item.id);

      return {
        url: `${BASE_URL}/properties/${slug}`,
        lastModified: item.created_at ? new Date(item.created_at) : now,
        changeFrequency: 'weekly',
        priority: 0.8,
      };
    });

    return [...staticRoutes, ...propertyRoutes];
  } catch {
    return staticRoutes;
  }
}