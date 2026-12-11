import type { MetadataRoute } from 'next';

const rawBaseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.janaabe.com';
const BASE_URL = rawBaseUrl.replace(/\/+$/, '');

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}