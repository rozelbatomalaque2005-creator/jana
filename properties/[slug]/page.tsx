import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, Mail, MapPin, MessageCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { Listing, formatPHP } from '@/types/listing';
import PropertyGallery from '@/components/PropertyGallery';
import ListingCard from '@/components/ListingCard';

export const revalidate = 60;

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: property } = await supabase
    .from('listings')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!property) {
    notFound();
  }

  const listing = property as Listing;

  const { data: relatedData } = await supabase
    .from('listings')
    .select('*')
    .neq('id', listing.id)
    .limit(3);

  const related = (relatedData as Listing[]) || [];

  const inquiryText = encodeURIComponent(
    `Hi Clarissa, I'm interested in ${listing.title} (${listing.ref_code}) listed at ${formatPHP(listing.price)}.`
  );
  const messengerHref = `https://m.me/clarissareyescebu?text=${inquiryText}`;
  const emailHref = `mailto:clarissa.reyes@ceburealty.ph?subject=${encodeURIComponent(
    `Inquiry: ${listing.title} (${listing.ref_code})`
  )}&body=${inquiryText}`;

  return (
    <main className="pt-28 sm:pt-36 pb-28 lg:pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link
        href="/properties"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-warm hover:text-charcoal mb-6"
      >
        <span>← Back to Properties</span>
      </Link>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-forest border border-mint-soft">
              {listing.status}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gold-soft text-charcoal">
              {listing.property_type}
            </span>
            <span className="text-xs text-slate-warm">Ref: {listing.ref_code}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-charcoal">{listing.title}</h1>
          <p className="text-sm sm:text-base text-slate-warm mt-1">{listing.location}</p>
        </div>

        <div className="lg:text-right">
          <p className="text-xs uppercase tracking-wider text-slate-warm">Price</p>
          <p className="text-3xl sm:text-4xl font-extrabold text-forest-deep">{formatPHP(listing.price)}</p>
          <p className="text-xs text-slate-warm">Cash or Bank Financing</p>
        </div>
      </div>

      <div className="mb-10">
        <PropertyGallery images={listing.images} title={listing.title} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white p-5 rounded-2xl border border-border-warm shadow-sm">
            <div>
              <p className="text-xs text-slate-warm">Bedrooms</p>
              <p className="font-bold text-base text-charcoal">{listing.bedrooms || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs text-slate-warm">Bathrooms</p>
              <p className="font-bold text-base text-charcoal">{listing.bathrooms || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs text-slate-warm">Floor Area</p>
              <p className="font-bold text-base text-charcoal">{listing.floor_area || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs text-slate-warm">Lot Area</p>
              <p className="font-bold text-base text-charcoal">{listing.lot_area || 'N/A'}</p>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-border-warm shadow-sm">
            <h2 className="font-bold text-xl text-charcoal mb-3">Property Overview</h2>
            <p className="text-sm sm:text-base text-slate-warm leading-relaxed">{listing.description}</p>

            {listing.inclusions?.length > 0 && (
              <>
                <h3 className="font-bold text-lg text-charcoal mt-7 mb-3">Inclusions &amp; Amenities</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-warm">
                  {listing.inclusions.map((inc) => (
                    <div key={inc} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-brand shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-border-warm shadow-sm">
            <h2 className="font-bold text-xl text-charcoal mb-2">Location</h2>
            <p className="text-sm text-slate-warm mb-4">
              Exact location pin is shared upon scheduling a viewing.
            </p>
            <div className="rounded-xl bg-pearl border border-border-warm h-52 flex flex-col items-center justify-center text-center p-6">
              <MapPin className="w-6 h-6 text-forest-deep mb-2" />
              <p className="font-bold text-base text-charcoal">{listing.location}</p>
              <p className="text-xs text-slate-warm mt-1">{listing.city}, Central Visayas, Philippines</p>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="bg-white p-6 rounded-2xl border border-border-warm shadow-md">
            <div className="flex items-center gap-3.5 pb-5 border-b border-border-warm">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border border-gold/50 shrink-0">
                <Image
                  src="/client-portrait.jpg"
                  alt="Clarissa Reyes"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div>
                <p className="font-bold text-base text-charcoal">Clarissa Reyes</p>
                <p className="text-xs text-slate-warm">PRC Accredited #018492</p>
                <span className="inline-block mt-1 text-[11px] font-medium text-forest">
                  ● Direct personal reply
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-warm mt-4 mb-5 leading-relaxed">
              Interested in this property or need a sample computation? Reach out directly:
            </p>

            <div className="space-y-3">
              <a
                href={messengerHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-emerald-brand hover:bg-forest text-white font-semibold text-sm px-5 py-4 transition min-h-[50px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on Messenger</span>
              </a>
              <a
                href={emailHref}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-pearl hover:bg-zinc-100 text-charcoal font-semibold text-sm px-5 py-3.5 border border-border-warm transition min-h-[48px]"
              >
                <Mail className="w-4 h-4 text-forest-deep" />
                <span>Email Me</span>
              </a>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <div className="mt-16 pt-12 border-t border-border-warm">
          <h2 className="font-bold text-2xl text-charcoal mb-6">Related Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <ListingCard key={item.id} listing={item} />
            ))}
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom CTA */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-border-warm p-3 flex items-center gap-2.5 shadow-lg">
        <a
          href={messengerHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-brand text-white font-semibold text-sm py-3.5 px-4 min-h-[48px]"
        >
          <span>Message on Messenger</span>
        </a>
        <a
          href={emailHref}
          className="inline-flex items-center justify-center rounded-full bg-pearl text-charcoal font-semibold text-sm py-3.5 px-4 border border-border-warm min-h-[48px]"
        >
          <span>Email Me</span>
        </a>
      </div>
    </main>
  );
}