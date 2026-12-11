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
  title: 'Condo for Rent | Condominium & Rental Listings',
  description:
    'Find condo for rent and condominium listings with Jana Abe (PRC Lic. 29752 • Under PRC Lic No. 001366, Cebu Realty and Brokerage).',
  keywords: [
    'condo for rent',
    'condo for rent cebu',
    'condominium for rent',
    'apartment condo rental',
  ],
  alternates: {
    canonical: '/condo-for-rent',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/condo-for-rent`,
    title: 'Condo for Rent | Jana Abe Real Estate',
    description:
      'Explore available condominium and rental listings with clear terms and direct inquiry assistance.',
  },
};

const config: SearchIntentLandingConfig = {
  slug: '/condo-for-rent',
  badge: 'Condo & Rental Search',
  h1: 'Condo for Rent — Condominium & Rental Options',
  intro:
    'Looking for a condo for rent? Browse available condominium and rental units, check unit details and location convenience, and inquire directly for availability, monthly rates, and lease terms.',
  highlights: [
    'Condominium & rental availability check',
    'Clear lease & viewing coordination',
    'Handled under Cebu Realty and Brokerage',
  ],
  defaultLocation: 'All',
  filterFn: (item) => {
    const combined =
      `${item.property_type || ''} ${item.title || ''} ${item.status || ''} ${item.description || ''}`.toLowerCase();
    return (
      combined.includes('rent') ||
      combined.includes('condo') ||
      combined.includes('condominium') ||
      combined.includes('lease')
    );
  },
  guideTitle: 'What to Confirm Before Renting a Condo',
  guideBody:
    'Before signing a lease or paying a reservation/security deposit, confirm monthly rental rate, association dues coverage, furnishing status, parking availability, minimum lease term, and move-in requirements.',
  faqs: [
    {
      question: 'Can I ask if a unit is furnished or bare before viewing?',
      answer:
        'Yes. Click the Email or Messenger inquiry button on any listing to confirm furnishing details, move-in dates, and lease terms.',
    },
    {
      question: 'What if no rental units are currently listed?',
      answer:
        'You can still reach out through the inquiry modal so Jana Abe can check upcoming or off-market availability matching your budget and preferred area.',
    },
  ],
  relatedLinks: [
    { label: 'House for Sale in Cebu', href: '/house-for-sale-cebu' },
    { label: 'House for Sale in Consolacion, Cebu', href: '/house-for-sale-consolacion' },
    { label: 'Properties in Bohol', href: '/properties-in-bohol' },
  ],
};

export default function CondoForRentPage() {
  return <SearchIntentLandingPage config={config} />;
}