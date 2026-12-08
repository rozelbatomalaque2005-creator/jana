import type { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://janatan.vercel.app';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
  ];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return staticRoutes;
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey);
  const { data: listings } = await supabase
    .from('listings')
    .select('slug, id, title, created_at');

  if (!listings || listings.length === 0) {
    return staticRoutes;
  }

  const propertyRoutes: MetadataRoute.Sitemap = listings.map((item) => {
    const slug =
      item.slug ||
      item.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-') ||
      String(item.id);

    return {
      url: `${BASE_URL}/properties/${slug}`,
      lastModified: item.created_at ? new Date(item.created_at) : new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    };
  });

  return [...staticRoutes, ...propertyRoutes];
}