'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Bath, BedDouble, Building2, Mail, MapPin, Maximize2 } from 'lucide-react';
import { Listing } from '@/types/listing';
import { useContactModal } from './ContactModalProvider';

interface PropertiesCatalogProps {
  initialListings: Listing[];
}

export default function PropertiesCatalog({ initialListings }: PropertiesCatalogProps) {
  const { openEmailModal } = useContactModal();
  const [selectedCity, setSelectedCity] = useState<string>('All');

  const cities = useMemo(() => {
    const uniqueCities = Array.from(
      new Set(initialListings.map((item) => item.city?.trim()).filter(Boolean))
    );
    return ['All', ...uniqueCities];
  }, [initialListings]);

  const filteredListings = useMemo(() => {
    if (selectedCity === 'All') return initialListings;
    return initialListings.filter(
      (item) => item.city?.trim().toLowerCase() === selectedCity.toLowerCase()
    );
  }, [initialListings, selectedCity]);

  return (
    <div>
      {/* Dynamic City Filter Pills */}
      {cities.length > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {cities.map((city) => {
            const active = selectedCity === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => setSelectedCity(city)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-emerald-brand text-white border-emerald-brand shadow-xs'
                    : 'bg-white text-slate-warm border-border-warm hover:border-emerald-brand/40 hover:text-charcoal'
                }`}
              >
                {city === 'All' ? 'All Locations' : city}
              </button>
            );
          })}
        </div>
      )}

      {/* Property Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredListings.map((property) => {
          const coverImage =
            property.images && property.images.length > 0 ? property.images[0] : null;

          return (
            <article
              key={property.id}
              className="group rounded-3xl bg-white border border-border-warm hover:border-emerald-brand/40 overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Property Image */}
                <div className="relative h-52 w-full bg-mint-soft/20 overflow-hidden flex items-center justify-center">
                  {coverImage ? (
                    <Image
                      src={coverImage}
                      alt={property.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <Building2 className="w-10 h-10 text-emerald-brand/40" />
                  )}

                  {property.property_type && (
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-xs text-forest-deep text-[11px] font-bold px-3 py-1 shadow-2xs">
                      {property.property_type}
                    </span>
                  )}

                  {property.status && (
                    <span className="absolute top-3 right-3 rounded-full bg-charcoal/80 backdrop-blur-xs text-white text-[11px] font-semibold px-3 py-1">
                      {property.status}
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-warm mb-1.5">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-emerald-brand shrink-0" />
                      <span>{property.location || property.city}</span>
                    </span>
                    {property.ref_code && (
                      <span className="text-[11px] font-semibold text-slate-warm/80">
                        {property.ref_code}
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading text-lg font-extrabold text-charcoal line-clamp-1">
                    {property.title}
                  </h3>

                  <p className="mt-1 font-heading text-xl font-extrabold text-emerald-brand">
                    ₱{Number(property.price || 0).toLocaleString()}
                  </p>

                  {property.description && (
                    <p className="mt-2 text-xs sm:text-sm text-slate-warm line-clamp-2">
                      {property.description}
                    </p>
                  )}

                  {/* Quick Specs */}
                  <div className="mt-4 pt-3.5 border-t border-border-warm/80 flex flex-wrap items-center gap-3 text-xs font-semibold text-charcoal">
                    {property.bedrooms && property.bedrooms !== '0' && property.bedrooms !== 0 && (
                      <span className="inline-flex items-center gap-1 bg-pearl px-2.5 py-1 rounded-full border border-border-warm">
                        <BedDouble className="w-3.5 h-3.5 text-emerald-brand" />
                        <span>{property.bedrooms} BR</span>
                      </span>
                    )}
                    {property.bathrooms && property.bathrooms !== '0' && property.bathrooms !== 0 && (
                      <span className="inline-flex items-center gap-1 bg-pearl px-2.5 py-1 rounded-full border border-border-warm">
                        <Bath className="w-3.5 h-3.5 text-emerald-brand" />
                        <span>{property.bathrooms} Bath</span>
                      </span>
                    )}
                    {property.floor_area && property.floor_area !== 'N/A' && (
                      <span className="inline-flex items-center gap-1 bg-pearl px-2.5 py-1 rounded-full border border-border-warm">
                        <Maximize2 className="w-3.5 h-3.5 text-emerald-brand" />
                        <span>{property.floor_area}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Action */}
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => openEmailModal(property.title)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-pearl hover:bg-emerald-brand text-charcoal hover:text-white border border-border-warm hover:border-emerald-brand font-semibold text-xs sm:text-sm py-2.5 transition cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Inquire About This Property</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}