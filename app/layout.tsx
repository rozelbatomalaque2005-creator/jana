import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ContactModalProvider } from '@/components/ContactModalProvider';
import { createClient } from '@/lib/supabase/server';
import { Listing } from '@/types/listing';

export const dynamic = 'force-dynamic';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Jana Tan | Real Estate Salesperson',
  description: 'Jana Tan — Real Estate Salesperson • PRC License No. 018492.',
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

  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="font-sans antialiased bg-white text-charcoal min-h-screen flex flex-col">
        <ContactModalProvider listings={listings}>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </ContactModalProvider>
      </body>
    </html>
  );
}