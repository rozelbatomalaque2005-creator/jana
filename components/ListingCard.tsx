import Image from 'next/image';
import Link from 'next/link';
import { Listing, formatPHP } from '@/types/listing';

const statusStyles: Record<Listing['status'], string> = {
  Available: 'bg-emerald-50 text-forest border-mint-soft',
  Reserved: 'bg-gold-soft text-amber-900 border-gold/40',
  Sold: 'bg-zinc-100 text-zinc-600 border-zinc-200',
};

export default function ListingCard({ listing }: { listing: Listing }) {
  const coverImage =
    listing.images?.[0] ||
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80';

  const specs = [listing.bedrooms, listing.bathrooms, listing.floor_area || listing.lot_area]
    .filter(Boolean)
    .join(' • ');

  return (
    <Link
      href={`/properties/${listing.slug}`}
      className="group bg-white rounded-2xl border border-border-warm overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
    >
      <div className="relative aspect-[16/10] bg-zinc-100 overflow-hidden">
        <Image
          src={coverImage}
          alt={listing.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusStyles[listing.status]}`}>
            {listing.status}
          </span>
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-charcoal/80 text-white backdrop-blur-sm">
            {listing.property_type}
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xl sm:text-2xl font-extrabold text-forest-deep mb-1">
            {formatPHP(listing.price)}
          </p>
          <h3 className="font-bold text-base sm:text-lg text-charcoal group-hover:text-emerald-brand transition line-clamp-1">
            {listing.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-warm mt-1">{listing.location}</p>
        </div>

        <div className="mt-5 pt-4 border-t border-border-warm flex items-center justify-between text-xs font-medium text-slate-warm">
          <span>{specs || 'Verified Title'}</span>
          <span className="text-forest-deep font-semibold group-hover:text-emerald-brand">Details →</span>
        </div>
      </div>
    </Link>
  );
}