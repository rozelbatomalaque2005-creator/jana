import { createClient } from '@/lib/supabase/server';
import { Listing } from '@/types/listing';
import PropertiesCatalog from '@/components/PropertiesCatalog';

export const revalidate = 60;

export default async function PropertiesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('listings')
    .select('*')
    .order('created_at', { ascending: false });

  const listings = (data as Listing[]) || [];

  return (
    <main className="pt-28 sm:pt-36 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-jade block mb-2">
          Metro Cebu Listings
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal mb-2">
          Browse Properties
        </h1>
        <p className="text-sm sm:text-base text-slate-warm">
          Filter by property type, city, or PHP budget. Click any listing for full specifications and direct inquiry links.
        </p>
      </div>

      <PropertiesCatalog initialListings={listings} />
    </main>
  );
}