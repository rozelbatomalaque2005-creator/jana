import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { Listing } from '@/types/listing';
import PropertiesCatalog from '@/components/PropertiesCatalog';

export interface LandingFaqItem {
  question: string;
  answer: string;
}

export interface SearchIntentLandingConfig {
  slug: string;
  badge: string;
  h1: string;
  intro: string;
  highlights: string[];
  defaultLocation?: string;
  defaultPropertyType?: string;
  filterFn: (listing: Listing) => boolean;
  guideTitle: string;
  guideBody: string;
  faqs: LandingFaqItem[];
  relatedLinks: { label: string; href: string }[];
}

export default async function SearchIntentLandingPage({
  config,
}: {
  config: SearchIntentLandingConfig;
}) {
  const supabase = await createClient();
  const { data: allListings } = await supabase
    .from('listings')
    .select('*')
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false });

  const listings = (allListings as Listing[]) || [];
  const matchedListings = listings.filter(config.filterFn);
  const catalogSource = matchedListings.length > 0 ? matchedListings : listings;

  return (
    <div className="bg-pearl text-charcoal min-h-screen pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        <div>
          <Link
            href="/#listings"
            className="inline-flex items-center gap-2 text-sm font-bold text-forest-deep hover:text-emerald-brand transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Properties</span>
          </Link>
        </div>

        {/* Hero / Search-Intent Header */}
        <section className="rounded-3xl bg-white border border-emerald-brand/15 p-6 sm:p-10 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-brand/12 text-forest-deep text-xs font-extrabold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-emerald-brand" />
              {config.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-warm">
              <ShieldCheck className="w-4 h-4 text-emerald-brand" />
              Jana Abe • PRC Lic. 29752 (Under PRC Lic No. 001366, Cebu Realty and Brokerage)
            </span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-charcoal leading-tight">
            {config.h1}
          </h1>

          <p className="text-sm sm:text-base text-slate-warm leading-relaxed max-w-4xl">
            {config.intro}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {config.highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-2xl bg-pearl border border-border-warm px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-charcoal"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-brand shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {matchedListings.length === 0 && listings.length > 0 && (
            <p className="text-xs font-semibold text-amber-900 bg-amber-400/15 border border-amber-400/30 rounded-2xl px-4 py-3">
              No active listings currently match this exact subset, so we&apos;re showing our full available catalog below—use the filters or inquire directly with Jana Abe for upcoming inventory.
            </p>
          )}
        </section>

        {/* Filtered / Interactive Listings Catalog */}
        <section aria-label="Available listings">
          <PropertiesCatalog
            initialListings={catalogSource}
            defaultLocation={config.defaultLocation ?? 'All'}
            defaultPropertyType={config.defaultPropertyType ?? 'All'}
          />
        </section>

        {/* Buyer / Renter Guide + Internal Links + FAQs */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-3xl bg-white border border-emerald-brand/15 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-2">
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-charcoal">
                {config.guideTitle}
              </h2>
              <p className="text-sm text-slate-warm leading-relaxed">{config.guideBody}</p>
            </div>

            <div className="space-y-4 pt-2 border-t border-border-warm">
              <h3 className="font-heading text-lg font-extrabold text-charcoal">
                Frequently Asked Questions
              </h3>
              {config.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-pearl border border-border-warm p-4 space-y-1.5"
                >
                  <p className="text-sm font-extrabold text-charcoal">{faq.question}</p>
                  <p className="text-xs sm:text-sm text-slate-warm leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-3xl bg-white border border-emerald-brand/15 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="font-heading text-lg font-extrabold text-charcoal">
              Explore More Property Searches
            </h2>
            <p className="text-xs sm:text-sm text-slate-warm">
              Browse other locations and property categories across Cebu and Bohol:
            </p>
            <div className="space-y-2.5">
              {config.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between rounded-2xl bg-pearl hover:bg-emerald-brand/10 border border-border-warm px-4 py-3 text-sm font-bold text-forest-deep transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-emerald-brand" />
                </Link>
              ))}
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}