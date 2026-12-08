import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ContactModalProvider } from '@/components/ContactModalProvider';
import { createClient } from '@/lib/supabase/server';
import { Listing } from '@/types/listing';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://janatan.vercel.app';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Jana Tan | Real Estate Salesperson in Cebu & Philippines',
    template: '%s | Jana Tan Real Estate',
  },
  description:
    'Explore house and lot, condominium, and lot listings across Cebu City, Liloan, Mandaue, Talisay, Lapu-Lapu, Minglanilla, and Bohol with Jana Tan (PRC License No. 018492).',
  keywords: [
    'Jana Tan real estate',
    'house and lot for sale Cebu',
    'Liloan house and lot Cebu',
    'Century Vine Liloan',
    'Cebu real estate salesperson',
    'PRC 018492 real estate',
    'properties in Cebu and Bohol',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_PH',
    url: SITE_URL,
    siteName: 'Jana Tan Real Estate',
    title: 'Jana Tan | Real Estate Salesperson in Cebu & Philippines',
    description:
      'Discover residential homes, lots, and condominiums across Cebu and the Philippines with transparent guidance from inquiry to turnover.',
    images: [
      {
        url: '/client-portrait.png',
        width: 800,
        height: 800,
        alt: 'Jana Tan, Licensed Real Estate Salesperson',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jana Tan | Real Estate Salesperson in Cebu & Philippines',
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
    name: 'Jana Tan',
    description:
      'Licensed Real Estate Salesperson (PRC License No. 018492) serving Cebu and nationwide Philippine property buyers.',
    url: SITE_URL,
    image: `${SITE_URL}/client-portrait.png`,
    areaServed: [
      'Cebu City',
      'Liloan, Cebu',
      'Mandaue City',
      'Talisay City',
      'Lapu-Lapu City',
      'Minglanilla, Cebu',
      'Bohol',
    ],
  };

  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="font-sans antialiased bg-white text-charcoal min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(agentJsonLd) }}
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