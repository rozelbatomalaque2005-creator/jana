import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ContactModalProvider } from '@/components/ContactModalProvider';
import { createClient } from '@/lib/supabase/server';
import { Listing } from '@/types/listing';

export const dynamic = 'force-dynamic';

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.janaabe.com';
const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Jana Abe | Real Estate Salesperson in Cebu & Philippines',
    template: '%s | Jana Abe Real Estate',
  },
  description:
    'Explore house and lot for sale, condo for rent, and lot listings across Cebu City, Consolacion, Liloan, Mandaue, Talisay, Lapu-Lapu, Minglanilla, and Bohol with Jana Abe (PRC Lic. 29752 • Under PRC Lic No. 001366, Cebu Realty and Brokerage).',
  keywords: [
    'Jana Abe real estate',
    'house for sale in Cebu',
    'house and lot for sale Cebu',
    'house for sale in Consolacion Cebu',
    'condo for rent Cebu',
    'Liloan house and lot Cebu',
    'Cebu Realty and Brokerage',
    'PRC 29752 real estate',
    'properties in Cebu and Bohol',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_PH',
    url: SITE_URL,
    siteName: 'Jana Abe Real Estate',
    title: 'Jana Abe | Real Estate Salesperson in Cebu & Philippines',
    description:
      'Discover residential homes, lots, and condominiums across Cebu and the Philippines with transparent guidance from inquiry to turnover.',
    images: [
      {
        url: '/client-portrait.png',
        width: 800,
        height: 800,
        alt: 'Jana Abe, PRC Accredited Real Estate Salesperson',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jana Abe | Real Estate Salesperson in Cebu & Philippines',
    description:
      'Discover residential homes, lots, and condominiums across Cebu and the Philippines.',
    images: ['/client-portrait.png'],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const { data: allListings } = await supabase
    .from('listings')
    .select('*')
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false });

  const listings = (allListings as Listing[]) || [];

  const agentJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Jana Abe',
    description:
      'PRC Accredited Real Estate Salesperson (PRC Lic. 29752 • Under PRC Lic No. 001366) under Cebu Realty and Brokerage serving Cebu and Bohol property buyers and renters.',
    url: SITE_URL,
    image: `${SITE_URL}/client-portrait.png`,
    memberOf: {
      '@type': 'Organization',
      name: 'Cebu Realty and Brokerage',
    },
    areaServed: [
      'Cebu City',
      'Consolacion, Cebu',
      'Liloan, Cebu',
      'Mandaue City',
      'Talisay City',
      'Lapu-Lapu City',
      'Minglanilla, Cebu',
      'Bohol',
    ],
  };

  const safeJsonLd = JSON.stringify(agentJsonLd).replace(/</g, '\\u003c');

  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="font-sans antialiased bg-white text-charcoal min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd }}
        />
        <ContactModalProvider listings={listings}>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </ContactModalProvider>
      </body>
    </html>
  );
}