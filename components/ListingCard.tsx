'use client';

import Link from 'next/link';
import { ArrowUpRight, Bath, BedDouble, Mail, MapPin, Maximize2 } from 'lucide-react';
import { formatPHP, Listing } from '@/types/listing';
import { useContactModal } from './ContactModalProvider';

interface ListingCardProps {
  listing: Listing;
}

export default function ListingCard({ listing }: ListingCardProps) {
  const { openEmailModal } = useContactModal();
  const coverImage =
    listing.images && listing.images.length > 0
      ? listing.images[0]
      : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80';

  const statusStyle =
    listing.status?.toLowerCase() === 'available'
      ? 'bg-emerald-500 text-white'
      : listing.status?.toLowerCase() === 'reserved'
      ? 'bg-amber-400 text-amber-950'
      : 'bg-charcoal/85 text-white';

  return (
    <article className="group rounded-3xl bg-white border border-border-warm hover:border-emerald-brand/50 overflow-hidden shadow-2xs hover:shadow-xl hover:shadow-emerald-brand/10 hover:-translate-y-1.5 transition-all duration-400 flex flex-col justify-between">
      <div>
        <Link href={`/properties/${listing.slug}`} className="block relative h-52 overflow-hidden bg-pearl">
          <img
            src={coverImage}
            alt={listing.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shadow-xs ${statusStyle}`}>
              {listing.status}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-forest-deep text-[11px] font-bold shadow-xs">
              {listing.property_type}
            </span>
          </div>
        </Link>

        <div className="p-5 space-y-2.5">
          <p className="font-heading text-xl font-extrabold bg-gradient-to-r from-forest-deep to-emerald-brand bg-clip-text text-transparent">
            {formatPHP(listing.price)}
          </p>

          <Link href={`/properties/${listing.slug}`}>
            <h3 className="font-heading text-base font-extrabold text-charcoal group-hover:text-emerald-brand transition-colors line-clamp-1">
              {listing.title}
            </h3>
          </Link>

          <p className="inline-flex items-center gap-1 text-xs font-medium text-slate-warm line-clamp-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-brand shrink-0" />
            <span>{listing.location}</span>
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold text-slate-warm border-t border-border-warm/70">
            {listing.bedrooms && (
              <span className="inline-flex items-center gap-1">
                <BedDouble className="w-3.5 h-3.5 text-emerald-brand" />
                {listing.bedrooms}
              </span>
            )}
            {listing.bathrooms && (
              <span className="inline-flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-emerald-brand" />
                {listing.bathrooms}
              </span>
            )}
            {(listing.floor_area || listing.lot_area) && (
              <span className="inline-flex items-center gap-1">
                <Maximize2 className="w-3.5 h-3.5 text-emerald-brand" />
                {listing.floor_area || listing.lot_area}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 pt-1 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => openEmailModal(listing.title)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-pearl hover:bg-emerald-brand/10 border border-border-warm hover:border-emerald-brand/40 text-xs font-bold text-charcoal transition-all cursor-pointer"
        >
          <Mail className="w-3.5 h-3.5 text-emerald-brand" />
          <span>Inquire</span>
        </button>

        <Link
          href={`/properties/${listing.slug}`}
          className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-brand hover:text-forest-deep transition-colors"
        >
          <span>Details</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}