import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Bath, BedDouble, CheckCircle2, Hash, MapPin, Maximize2, Ruler } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { formatPHP, Listing } from '@/types/listing';
import PropertyGallery from '@/components/PropertyGallery';

export const dynamic = 'force-dynamic';

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from('listings')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!data) {
    notFound();
  }

  const listing = data as Listing;
  const images = listing.images ?? [];
  const inclusions = listing.inclusions ?? [];

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Link
        href="/#listings"
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-warm hover:text-emerald-brand transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Properties</span>
      </Link>

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-brand/10 text-forest-deep text-xs font-bold">
                {listing.property_type}
              </span>
              <span className="px-3 py-1 rounded-full bg-pearl border border-border-warm text-charcoal text-xs font-bold">
                {listing.status}
              </span>
              {listing.ref_code && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-warm">
                  <Hash className="w-3.5 h-3.5" />
                  {listing.ref_code}
                </span>
              )}
            </div>

            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-charcoal tracking-tight">
              {listing.title}
            </h1>

            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-warm">
              <MapPin className="w-4 h-4 text-emerald-brand shrink-0" />
              <span>{listing.location}</span>
            </p>
          </div>

          <div className="sm:text-right">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-warm">Selling Price</p>
            <p className="font-heading text-2xl sm:text-3xl font-extrabold text-emerald-brand">
              {formatPHP(listing.price)}
            </p>
          </div>
        </div>

        <PropertyGallery images={images} title={listing.title} />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {listing.bedrooms && (
            <div className="rounded-2xl bg-pearl border border-border-warm p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-warm mb-1">
                <BedDouble className="w-4 h-4 text-emerald-brand" />
                <span>Bedrooms</span>
              </div>
              <p className="font-heading font-bold text-charcoal">{listing.bedrooms}</p>
            </div>
          )}
          {listing.bathrooms && (
            <div className="rounded-2xl bg-pearl border border-border-warm p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-warm mb-1">
                <Bath className="w-4 h-4 text-emerald-brand" />
                <span>Bathrooms</span>
              </div>
              <p className="font-heading font-bold text-charcoal">{listing.bathrooms}</p>
            </div>
          )}
          {listing.floor_area && (
            <div className="rounded-2xl bg-pearl border border-border-warm p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-warm mb-1">
                <Maximize2 className="w-4 h-4 text-emerald-brand" />
                <span>Floor Area</span>
              </div>
              <p className="font-heading font-bold text-charcoal">{listing.floor_area}</p>
            </div>
          )}
          {listing.lot_area && (
            <div className="rounded-2xl bg-pearl border border-border-warm p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-warm mb-1">
                <Ruler className="w-4 h-4 text-emerald-brand" />
                <span>Lot Area</span>
              </div>
              <p className="font-heading font-bold text-charcoal">{listing.lot_area}</p>
            </div>
          )}
        </div>

        {listing.description && (
          <div className="rounded-3xl bg-white border border-border-warm p-6 sm:p-8 space-y-3">
            <h2 className="font-heading text-lg font-extrabold text-charcoal">Property Overview</h2>
            <p className="text-sm sm:text-base text-slate-warm leading-relaxed whitespace-pre-line">
              {listing.description}
            </p>
          </div>
        )}

        {inclusions.length > 0 && (
          <div className="rounded-3xl bg-pearl border border-border-warm p-6 sm:p-8 space-y-4">
            <h2 className="font-heading text-lg font-extrabold text-charcoal">
              Features &amp; Inclusions
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {inclusions.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-sm font-medium text-charcoal">
                  <CheckCircle2 className="w-4 h-4 text-emerald-brand shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}