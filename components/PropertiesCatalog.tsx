'use client';

import { useMemo, useState } from 'react';
import { Building2, Search, SlidersHorizontal, X } from 'lucide-react';
import { Listing } from '@/types/listing';
import ListingCard from './ListingCard';

interface PropertiesCatalogProps {
  initialListings: Listing[];
}

export default function PropertiesCatalog({ initialListings }: PropertiesCatalogProps) {
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const cities = useMemo(() => {
    const unique = Array.from(
      new Set(
        initialListings
          .map((item) => item.city?.trim())
          .filter((city): city is string => Boolean(city))
      )
    );
    return ['All', ...unique];
  }, [initialListings]);

  const propertyTypes = useMemo(() => {
    const unique = Array.from(
      new Set(
        initialListings
          .map((item) => item.property_type?.trim())
          .filter((type): type is string => Boolean(type))
      )
    );
    return ['All', ...unique];
  }, [initialListings]);

  const statuses = useMemo(() => {
    const unique = Array.from(
      new Set(
        initialListings
          .map((item) => item.status?.trim())
          .filter((status): status is string => Boolean(status))
      )
    );
    return ['All', ...unique];
  }, [initialListings]);

  const filteredListings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return initialListings.filter((listing) => {
      const matchesCity =
        selectedCity === 'All' ||
        listing.city?.trim().toLowerCase() === selectedCity.toLowerCase();

      const matchesType =
        selectedType === 'All' ||
        listing.property_type?.trim().toLowerCase() === selectedType.toLowerCase();

      const matchesStatus =
        selectedStatus === 'All' ||
        listing.status?.trim().toLowerCase() === selectedStatus.toLowerCase();

      const matchesQuery =
        !query ||
        listing.title.toLowerCase().includes(query) ||
        listing.location.toLowerCase().includes(query) ||
        listing.city.toLowerCase().includes(query) ||
        (listing.ref_code && listing.ref_code.toLowerCase().includes(query));

      return matchesCity && matchesType && matchesStatus && matchesQuery;
    });
  }, [initialListings, selectedCity, selectedType, selectedStatus, searchQuery]);

  const hasActiveFilters =
    selectedCity !== 'All' ||
    selectedType !== 'All' ||
    selectedStatus !== 'All' ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    setSelectedCity('All');
    setSelectedType('All');
    setSelectedStatus('All');
    setSearchQuery('');
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-pearl border border-border-warm p-4 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-warm absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, barangay, city, or reference code..."
              className="w-full pl-11 pr-10 py-2.5 rounded-2xl bg-white border border-border-warm text-sm text-charcoal placeholder:text-slate-warm/70 focus:outline-none focus:border-emerald-brand transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-warm hover:text-charcoal cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-2.5">
            <div className="relative flex-1 sm:flex-initial">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                aria-label="Filter by property type"
                className="w-full sm:w-44 px-3.5 py-2.5 rounded-2xl bg-white border border-border-warm text-sm font-semibold text-charcoal focus:outline-none focus:border-emerald-brand cursor-pointer"
              >
                {propertyTypes.map((type) => (
                  <option key={type} value={type}>
                    {type === 'All' ? 'All Property Types' : type}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative flex-1 sm:flex-initial">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                aria-label="Filter by availability status"
                className="w-full sm:w-40 px-3.5 py-2.5 rounded-2xl bg-white border border-border-warm text-sm font-semibold text-charcoal focus:outline-none focus:border-emerald-brand cursor-pointer"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === 'All' ? 'All Statuses' : status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-warm mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-brand" />
              <span>Location:</span>
            </span>
            {cities.map((city) => {
              const isActive = selectedCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-brand text-white shadow-2xs'
                      : 'bg-white border border-border-warm text-slate-warm hover:border-emerald-brand/40 hover:text-charcoal'
                  }`}
                >
                  {city}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-brand hover:text-forest-deep transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-warm px-1">
        <span>
          Showing <strong className="text-charcoal">{filteredListings.length}</strong>{' '}
          {filteredListings.length === 1 ? 'property' : 'properties'}
        </span>
      </div>

      {filteredListings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing) => (
            <ListingCard key={String(listing.id)} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-pearl border border-border-warm p-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-brand/10 text-emerald-brand flex items-center justify-center mx-auto">
            <Building2 className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-lg font-extrabold text-charcoal">
            No matching properties
          </h3>
          <p className="text-sm text-slate-warm max-w-md mx-auto">
            Try clearing your search term or switching location and property type filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-brand hover:bg-forest-deep text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Show All Properties
          </button>
        </div>
      )}
    </div>
  );
}