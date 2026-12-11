'use client';

import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Filter,
  MapPin,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { Listing } from '@/types/listing';
import ListingCard from './ListingCard';

interface PropertiesCatalogProps {
  listings?: Listing[] | null;
  initialListings?: Listing[] | null;
}

const DEFAULT_LOCATIONS = [
  'All',
  'Cebu City',
  'Consolacion',
  'Liloan',
  'Lapu-Lapu',
  'Mandaue',
  'Talisay',
  'Minglanilla',
  'Bohol',
];

const BUDGET_FILTERS = [
  { label: 'Any Budget', value: 'all' },
  { label: 'Under ₱5M', value: 'under-5m' },
  { label: '₱5M – ₱10M', value: '5m-10m' },
  { label: '₱10M – ₱20M', value: '10m-20m' },
  { label: '₱20M+', value: '20m-plus' },
];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'title-asc';

function parsePriceValue(price: unknown): number {
  if (typeof price === 'number' && !Number.isNaN(price)) {
    return price;
  }
  if (typeof price === 'string') {
    const cleaned = Number(price.replace(/[^0-9.]/g, ''));
    return Number.isNaN(cleaned) ? 0 : cleaned;
  }
  return 0;
}

export default function PropertiesCatalog({
  listings,
  initialListings,
}: PropertiesCatalogProps) {
  const rawListings = listings ?? initialListings ?? [];

  const safeListings = useMemo(
    () => (Array.isArray(rawListings) ? rawListings.filter(Boolean) : []),
    [rawListings]
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedBudget, setSelectedBudget] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const propertyTypes = useMemo(() => {
    const dynamicTypes = Array.from(
      new Set(
        safeListings
          .map((item) => item.property_type?.trim())
          .filter((val): val is string => Boolean(val))
      )
    );
    const defaults = ['House & Lot', 'Condominium', 'Lot Only', 'Commercial'];
    return Array.from(new Set([...defaults, ...dynamicTypes]));
  }, [safeListings]);

  const locationFilters = useMemo(() => {
    const dynamicLocations = Array.from(
      new Set(
        safeListings
          .flatMap((item) => {
            const parts: string[] = [];
            if (item.location?.trim()) parts.push(item.location.trim());
            const ext = item as Listing & { city?: string | null; province?: string | null };
            if (ext.city?.trim()) parts.push(ext.city.trim());
            if (ext.province?.trim()) parts.push(ext.province.trim());
            return parts;
          })
          .filter((val): val is string => Boolean(val))
      )
    );

    const merged = Array.from(new Set([...DEFAULT_LOCATIONS, ...dynamicLocations]));
    // Keep 'All' first, followed by other locations (cap pills if list grows very large)
    const rest = merged.filter((loc) => loc !== 'All').slice(0, 12);
    return ['All', ...rest];
  }, [safeListings]);

  const statuses = useMemo(() => {
    const dynamicStatuses = Array.from(
      new Set(
        safeListings
          .map((item) => item.status?.trim())
          .filter((val): val is string => Boolean(val))
      )
    );
    return dynamicStatuses.length > 0
      ? dynamicStatuses
      : ['Available', 'Reserved', 'Pre-Selling'];
  }, [safeListings]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedType !== 'All' ||
    selectedStatus !== 'All' ||
    selectedLocation !== 'All' ||
    selectedBudget !== 'all' ||
    sortBy !== 'featured';

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedType('All');
    setSelectedStatus('All');
    setSelectedLocation('All');
    setSelectedBudget('all');
    setSortBy('featured');
  };

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = safeListings.filter((item) => {
      const ext = item as Listing & {
        city?: string | null;
        province?: string | null;
        description?: string | null;
      };
      const title = (item.title || '').toLowerCase();
      const location = (item.location || '').toLowerCase();
      const city = (ext.city || '').toLowerCase();
      const province = (ext.province || '').toLowerCase();
      const description = (ext.description || '').toLowerCase();
      const type = (item.property_type || '').toLowerCase();
      const status = (item.status || '').toLowerCase();
      const idText = String(item.id || '').toLowerCase();
      const slugText = String(item.slug || '').toLowerCase();
      const priceNum = parsePriceValue(item.price);

      const combinedLocationText = `${location} ${city} ${province}`;

      const matchesSearch =
        !q ||
        title.includes(q) ||
        combinedLocationText.includes(q) ||
        description.includes(q) ||
        type.includes(q) ||
        status.includes(q) ||
        idText.includes(q) ||
        slugText.includes(q);

      const matchesType =
        selectedType === 'All' || type === selectedType.toLowerCase();

      const matchesStatus =
        selectedStatus === 'All' || status === selectedStatus.toLowerCase();

      const locFilter = selectedLocation.toLowerCase();
      const matchesLocation =
        selectedLocation === 'All' ||
        combinedLocationText.includes(locFilter) ||
        (locFilter === 'lapu-lapu' &&
          (combinedLocationText.includes('lapu-lapu') ||
            combinedLocationText.includes('lapu lapu') ||
            combinedLocationText.includes('mactan') ||
            combinedLocationText.includes('marigondon')));

      let matchesBudget = true;
      if (selectedBudget === 'under-5m') {
        matchesBudget = priceNum > 0 && priceNum < 5_000_000;
      } else if (selectedBudget === '5m-10m') {
        matchesBudget = priceNum >= 5_000_000 && priceNum <= 10_000_000;
      } else if (selectedBudget === '10m-20m') {
        matchesBudget = priceNum > 10_000_000 && priceNum <= 20_000_000;
      } else if (selectedBudget === '20m-plus') {
        matchesBudget = priceNum > 20_000_000;
      }

      return (
        matchesSearch &&
        matchesType &&
        matchesStatus &&
        matchesLocation &&
        matchesBudget
      );
    });

    if (sortBy === 'price-asc') {
      return [...matches].sort(
        (a, b) => parsePriceValue(a.price) - parsePriceValue(b.price)
      );
    }
    if (sortBy === 'price-desc') {
      return [...matches].sort(
        (a, b) => parsePriceValue(b.price) - parsePriceValue(a.price)
      );
    }
    if (sortBy === 'title-asc') {
      return [...matches].sort((a, b) =>
        (a.title || '').localeCompare(b.title || '')
      );
    }
    return matches;
  }, [
    safeListings,
    searchQuery,
    selectedType,
    selectedStatus,
    selectedLocation,
    selectedBudget,
    sortBy,
  ]);

  return (
    <section id="listings" className="scroll-mt-20 space-y-6">
      {/* Enhanced Search & Filter Toolbar */}
      <div className="rounded-3xl bg-white border border-emerald-brand/15 p-5 sm:p-6 shadow-sm space-y-4">
        {/* Top Row: Search Input, Property Type, Status & Sort */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-warm absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, barangay, city, province, or code..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-pearl/70 border border-border-warm focus:border-emerald-brand focus:bg-white focus:outline-none text-sm font-medium text-charcoal placeholder:text-slate-warm/80 transition-colors"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Property Type"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-pearl/70 border border-border-warm focus:border-emerald-brand focus:bg-white focus:outline-none text-sm font-bold text-charcoal cursor-pointer transition-colors"
            >
              <option value="All">All Property Types</option>
              {propertyTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Listing Status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-pearl/70 border border-border-warm focus:border-emerald-brand focus:bg-white focus:outline-none text-sm font-bold text-charcoal cursor-pointer transition-colors"
            >
              <option value="All">All Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 relative">
            <ArrowUpDown className="w-3.5 h-3.5 text-emerald-brand absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              aria-label="Sort Properties"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-pearl/70 border border-border-warm focus:border-emerald-brand focus:bg-white focus:outline-none text-sm font-bold text-charcoal cursor-pointer transition-colors"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
              <option value="title-asc">Name: A–Z</option>
            </select>
          </div>
        </div>

        {/* Middle Row: Location Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-warm mr-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-brand" />
            Location:
          </span>

          {locationFilters.map((loc) => {
            const active = selectedLocation === loc;
            return (
              <button
                key={loc}
                type="button"
                onClick={() => setSelectedLocation(loc)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-forest-deep text-white shadow-2xs'
                    : 'bg-pearl hover:bg-emerald-brand/10 text-charcoal border border-border-warm hover:border-emerald-brand/40'
                }`}
              >
                {loc}
              </button>
            );
          })}
        </div>

        {/* Bottom Row: Budget Range Pills & Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-warm/70">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-warm mr-1">
              <Filter className="w-3.5 h-3.5 text-amber-500" />
              Budget:
            </span>

            {BUDGET_FILTERS.map((budget) => {
              const active = selectedBudget === budget.value;
              return (
                <button
                  key={budget.value}
                  type="button"
                  onClick={() => setSelectedBudget(budget.value)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-emerald-brand to-teal-600 text-white shadow-2xs'
                      : 'bg-white hover:bg-amber-400/10 text-charcoal border border-border-warm hover:border-amber-400/50'
                  }`}
                >
                  {budget.label}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/40 text-xs font-extrabold text-amber-950 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Count Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-sm font-medium text-slate-warm">
          Showing{' '}
          <span className="font-extrabold text-charcoal">
            {filteredListings.length}
          </span>{' '}
          {filteredListings.length === 1 ? 'property' : 'properties'}
          {selectedLocation !== 'All' && (
            <span>
              {' '}
              in <strong className="text-forest-deep">{selectedLocation}</strong>
            </span>
          )}
        </p>

        {hasActiveFilters && (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-brand">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Filtered results
          </span>
        )}
      </div>

      {/* Properties Grid or Empty State */}
      {filteredListings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing, idx) => (
            <ListingCard
              key={listing.id ?? listing.slug ?? idx}
              listing={listing}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-emerald-brand/15 p-10 text-center space-y-3 shadow-sm">
          <p className="font-heading text-lg font-extrabold text-charcoal">
            No matching properties found
          </p>
          <p className="text-sm text-slate-warm max-w-md mx-auto">
            Try clearing one of your budget, location, or status filters—or reach
            out directly to Jana for off-market and upcoming properties.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-forest-deep to-emerald-brand text-white text-xs font-bold shadow-sm cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Show All Properties</span>
          </button>
        </div>
      )}
    </section>
  );
}