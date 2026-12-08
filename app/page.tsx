import { Building2, Home, MapPin, Sparkles } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { Listing } from '@/types/listing';
import InteractiveClientHero from '@/components/InteractiveClientHero';
import PropertiesCatalog from '@/components/PropertiesCatalog';
import ClientFeedbacksSection from '@/components/ClientFeedbacksSection';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const supabase = await createClient();
  const { data: allListings, error } = await supabase
    .from('listings')
    .select('*')
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false });

  console.log('--- SUPABASE LISTINGS CHECK ---', {
    count: allListings?.length ?? 0,
    error,
    urlSet: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
    publishableKeySet: Boolean(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
  });

  const listings = (allListings as Listing[]) || [];

  return (
    <main>
      <InteractiveClientHero listings={listings} />

      <section id="listings" className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-brand/10 text-forest-deep text-xs font-bold tracking-wide uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-brand" />
            <span>Cebu &amp; Philippines Portfolio</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-charcoal tracking-tight">
            Properties
          </h2>
        </div>

        {listings.length > 0 ? (
          <PropertiesCatalog initialListings={listings} />
        ) : (
          <div
            className="relative overflow-hidden rounded-3xl border border-border-warm p-6 sm:p-10 shadow-2xs"
            style={{
              backgroundColor: '#FAF9F6',
              backgroundImage:
                'radial-gradient(circle at 50% 50%, rgba(24, 145, 70, 0.09) 0%, transparent 70%), linear-gradient(to right, rgba(24, 145, 70, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(24, 145, 70, 0.05) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 36px 36px, 36px 36px',
            }}
          >
            <div
              aria-hidden="true"
              className="grid grid-cols-1 md:grid-cols-3 gap-5 opacity-45 select-none pointer-events-none"
            >
              {[1, 2, 3].map((slot) => (
                <div
                  key={slot}
                  className="rounded-2xl bg-white/80 border border-border-warm/80 p-4 flex flex-col gap-3"
                >
                  <div className="h-36 rounded-xl bg-gradient-to-br from-mint-soft/30 via-pearl to-emerald-brand/10 border border-dashed border-emerald-brand/20 flex items-center justify-center">
                    <Home className="w-7 h-7 text-emerald-brand/30" />
                  </div>
                  <div className="space-y-2 pt-1">
                    <div className="h-3.5 w-2/3 rounded-full bg-charcoal/10" />
                    <div className="h-3 w-1/2 rounded-full bg-emerald-brand/15" />
                  </div>
                </div>
              ))}
            </div>

            <div className="absolute inset-0 flex items-center justify-center p-4 bg-white/45 backdrop-blur-[3px]">
              <div className="rounded-3xl bg-white/95 border border-emerald-brand/20 shadow-lg shadow-charcoal/5 px-8 py-7 sm:px-10 sm:py-8 text-center max-w-md w-full">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-brand/15 to-mint-soft/30 border border-emerald-brand/20 text-emerald-brand flex items-center justify-center mx-auto mb-4 shadow-2xs">
                  <Building2 className="w-7 h-7" />
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-charcoal">
                  No properties yet
                </h3>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-slate-warm">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-pearl border border-border-warm">
                    <MapPin className="w-3 h-3 text-emerald-brand" />
                    Cebu &amp; PH
                  </span>
                  <span className="px-3 py-1 rounded-full bg-pearl border border-border-warm">
                    House &amp; Lot
                  </span>
                  <span className="px-3 py-1 rounded-full bg-pearl border border-border-warm">
                    Condominium
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      <ClientFeedbacksSection />
    </main>
  );
}