import type { Metadata } from 'next';
import SearchIntentLandingPage, {
  SearchIntentLandingConfig,
} from '@/components/SearchIntentLandingPage';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.janaabe.com').replace(
  /\/+$/,
  ''
);

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Properties in Bohol | Panglao, Tagbilaran & Bohol Real Estate',
  description:
    'Explore properties in Bohol including residential, lot, and investment listings across Panglao, Tagbilaran, and Bohol with Jana Abe (PRC Lic. 29752 • Under PRC Lic No. 001366, Cebu Realty and Brokerage).',
  keywords: [
    'properties in bohol',
    'bohol real estate',
    'lot for sale bohol',
    'panglao property for sale',
  ],
  alternates: {
    canonical: '/properties-in-bohol',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/properties-in-bohol`,
    title: 'Properties in Bohol | Jana Abe Real Estate',
    description:
      'Browse available real estate listings in Bohol with PRC-accredited guidance from Jana Abe.',
  },
};

const config: SearchIntentLandingConfig = {
  slug: '/properties-in-bohol',
  badge: 'Bohol Real Estate',
  h1: 'Properties in Bohol — Residential & Land Listings',
  intro:
    'Discover properties in Bohol for residential living, vacation or retirement planning, and long-term land investment. Review available listings and connect with Jana Abe (PRC Lic. 29752 • Under PRC Lic No. 001366, Cebu Realty and Brokerage).',
  highlights: [
    'Bohol province, Panglao & Tagbilaran coverage',
    'Residential & land investment options',
    'Direct inquiry & viewing assistance',
  ],
  defaultLocation: 'Bohol',
  filterFn: (item) => {
    const combined = `${item.location || ''} ${item.city || ''} ${item.title || ''}`.toLowerCase();
    return (
      combined.includes('bohol') ||
      combined.includes('panglao') ||
      combined.includes('tagbilaran') ||
      combined.includes('bien unido') ||
      combined.includes('tawala')
    );
  },
  guideTitle: 'Evaluating Real Estate in Bohol',
  guideBody:
    'When evaluating properties in Bohol, buyers typically look at road access, distance to commercial centers or tourism/airport corridors, utility readiness, and whether the property is intended for personal residence, rental potential, or land banking.',
  faqs: [
    {
      question: 'Are Bohol listings included in the main catalog as well?',
      answer:
        'Yes—Bohol properties appear in the main catalog and have this dedicated route so buyers searching specifically for Bohol can browse them in one place.',
    },
    {
      question: 'How can I request more details on a Bohol listing?',
      answer:
        'Open the listing page for full details and map pin, or click Email or Messenger to ask Jana Abe directly.',
    },
  ],
  relatedLinks: [
    { label: 'House for Sale in Cebu', href: '/house-for-sale-cebu' },
    { label: 'House for Sale in Consolacion, Cebu', href: '/house-for-sale-consolacion' },
    { label: 'Condo for Rent', href: '/condo-for-rent' },
  ],
};

export default function PropertiesInBoholPage() {
  return <SearchIntentLandingPage config={config} />;
}