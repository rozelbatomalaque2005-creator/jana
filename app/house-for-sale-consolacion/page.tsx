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
  title: 'House for Sale in Consolacion Cebu | North Cebu Homes',
  description:
    'Explore house for sale in Consolacion Cebu and nearby North Cebu residential communities with Jana Abe (PRC Lic. 29752 • Under PRC Lic No. 001366, Cebu Realty and Brokerage).',
  keywords: [
    'house for sale in consolacion cebu',
    'consolacion house and lot for sale',
    'house for sale consolacion',
    'north cebu house and lot',
  ],
  alternates: {
    canonical: '/house-for-sale-consolacion',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/house-for-sale-consolacion`,
    title: 'House for Sale in Consolacion Cebu | Jana Abe Real Estate',
    description:
      'Browse available residential properties in Consolacion, Cebu with transparent guidance from Jana Abe.',
  },
};

const config: SearchIntentLandingConfig = {
  slug: '/house-for-sale-consolacion',
  badge: 'Consolacion, Cebu',
  h1: 'House for Sale in Consolacion, Cebu',
  intro:
    'Browse homes and residential listings in Consolacion, Cebu—conveniently positioned along the north corridor near commercial hubs, schools, medical facilities, and routes toward Mandaue, Cebu City, and Liloan.',
  highlights: [
    'North Cebu growth corridor access',
    'Near malls, schools & hospitals',
    'PRC-accredited inquiry & viewing support',
  ],
  defaultLocation: 'Consolacion',
  filterFn: (item) => {
    const loc = (item.location || '').toLowerCase();
    const title = (item.title || '').toLowerCase();
    return loc.includes('consolacion') || title.includes('consolacion');
  },
  guideTitle: 'Why Buyers Look at Consolacion, Cebu',
  guideBody:
    'Consolacion offers a practical balance between residential neighborhood living and access to major commercial roads, making it a frequent choice for first-time homebuyers and families in Northern Cebu.',
  faqs: [
    {
      question: 'How do I check exact barangay location and subdivision details in Consolacion?',
      answer:
        'Open any listing to review its location details and map pin, or send a message/email inquiry to confirm exact subdivision availability and viewing dates.',
    },
    {
      question: 'Are listings in Consolacion updated dynamically?',
      answer:
        'Yes, available listings are pulled live from the catalog database whenever the page is loaded.',
    },
  ],
  relatedLinks: [
    { label: 'All House for Sale in Cebu', href: '/house-for-sale-cebu' },
    { label: 'Condo for Rent', href: '/condo-for-rent' },
    { label: 'Properties in Bohol', href: '/properties-in-bohol' },
  ],
};

export default function HouseForSaleConsolacionPage() {
  return <SearchIntentLandingPage config={config} />;
}