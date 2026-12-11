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
  title: 'House for Sale in Cebu | House & Lot Listings',
  description:
    'Browse house for sale in Cebu and house and lot listings across Cebu City, Consolacion, Liloan, Mandaue, Talisay, Lapu-Lapu, and Minglanilla with Jana Abe (PRC Lic. 29752 • Under PRC Lic No. 001366, Cebu Realty and Brokerage).',
  keywords: [
    'house for sale in cebu',
    'house and lot for sale cebu',
    'cebu house for sale',
    'pag-ibig house and lot cebu',
    'jana abe cebu real estate',
  ],
  alternates: {
    canonical: '/house-for-sale-cebu',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/house-for-sale-cebu`,
    title: 'House for Sale in Cebu | Jana Abe Real Estate',
    description:
      'Explore residential house and lot options in Cebu with sample computations, site viewings, and PRC-accredited guidance.',
  },
};

const config: SearchIntentLandingConfig = {
  slug: '/house-for-sale-cebu',
  badge: 'House for Sale in Cebu',
  h1: 'House for Sale in Cebu — Residential Homes & House and Lot Options',
  intro:
    'Find residential homes and house-and-lot developments across Cebu, from growing northern municipalities to established city and southern corridors. Compare pricing, payment options, and location convenience with Jana Abe (PRC Lic. 29752 • Under PRC Lic No. 001366, Cebu Realty and Brokerage).',
  highlights: [
    'Cebu City, Consolacion, Liloan, Mandaue, Talisay & South',
    'Sample computations & financing guidance',
    'Direct site viewing coordination',
  ],
  defaultLocation: 'All',
  filterFn: (item) => {
    const loc = (item.location || '').toLowerCase();
    const type = (item.property_type || '').toLowerCase();
    const title = (item.title || '').toLowerCase();
    const isBohol =
      loc.includes('bohol') ||
      loc.includes('panglao') ||
      loc.includes('tagbilaran') ||
      loc.includes('bien unido');
    const isRental =
      type.includes('rent') ||
      title.includes('for rent') ||
      title.includes('condo for rent');
    return !isBohol && !isRental;
  },
  guideTitle: 'Buying a House in Cebu: What Buyers Typically Compare',
  guideBody:
    'When comparing a house for sale in Cebu, buyers usually weigh daily commute routes, proximity to schools, hospitals, and commercial hubs, subdivision turnover timelines, and whether spot cash, bank financing, or Pag-IBIG fits their budget best.',
  faqs: [
    {
      question: 'Which areas in Cebu are best for families looking for a house and lot?',
      answer:
        'Consolacion and Liloan are popular for growing north-side communities, Mandaue and Cebu City suit central access, and Talisay and Minglanilla appeal to buyers looking toward the south.',
    },
    {
      question: 'Can I request a sample payment breakdown before scheduling a site tour?',
      answer:
        'Yes. You can use the inquiry options on any listing or catalog card to request available payment terms, computation details, and viewing schedules.',
    },
  ],
  relatedLinks: [
    { label: 'House for Sale in Consolacion, Cebu', href: '/house-for-sale-consolacion' },
    { label: 'Condo for Rent', href: '/condo-for-rent' },
    { label: 'Properties in Bohol', href: '/properties-in-bohol' },
  ],
};

export default function HouseForSaleCebuPage() {
  return <SearchIntentLandingPage config={config} />;
}