'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { formatPHP, Listing } from '@/types/listing';
import { useContactModal } from './ContactModalProvider';

interface PropertiesCatalogProps {
  initialListings?: Listing[] | null;
  listings?: Listing[] | null;
  defaultLocation?: string;
  defaultPropertyType?: string;
}

const LOCATION_CHIPS = [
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

const BUDGET_OPTIONS = [
  { id: 'all', label: 'Any Budget' },
  { id: 'under-5m', label: 'Under ₱5M' },
  { id: '5m-10m', label: '₱5M – ₱10M' },
  { id: '10m-20m', label: '₱10M – ₱20M' },
  { id: '20m-plus', label: '₱20M+' },
] as const;

type BudgetFilterId = (typeof BUDGET_OPTIONS)[number]['id'];
type SortOption = 'featured' | 'price-asc' | 'price-desc';

function matchesBudget(price: number | string | null | undefined, budget: BudgetFilterId): boolean {
  if (budget === 'all') return true;
  const numericPrice =
    typeof price === 'number' ? price : Number(String(price ?? '').replace(/[^0-9.]/g, ''));
  if (!numericPrice || Number.isNaN(numericPrice)) return true;

  switch (budget) {
    case 'under-5m':
      return numericPrice < 5_000_000;
    case '5m-10m':
      return numericPrice >= 5_000_000 && numericPrice <= 10_000_000;
    case '10m-20m':
      return numericPrice > 10_000_000 && numericPrice <= 20_000_000;
    case '20m-plus':
      return numericPrice > 20_000_000;
    default:
      return true;
  }
}

export default function PropertiesCatalog({
  initialListings,
  listings,
  defaultLocation = 'All',
  defaultPropertyType = 'All',
}: PropertiesCatalogProps) {
  const rawList = initialListings ?? listings;
  const safeListings = useMemo(() => (Array.isArray(rawList) ? rawList : []), [rawList]);
  const { openEmailModal, openMessengerModal } = useContactModal();

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState(defaultPropertyType);
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState(defaultLocation);
  const [selectedBudget, setSelectedBudget] = useState<BudgetFilterId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const propertyTypes = useMemo(() => {
    const unique = new Set<string>();
    safeListings.forEach((item) => {
      if (item.property_type?.trim()) unique.add(item.property_type.trim());
    });
    if (defaultPropertyType && defaultPropertyType !== 'All') {
      unique.add(defaultPropertyType);
    }
    return ['All', ...Array.from(unique)];
  }, [safeListings, defaultPropertyType]);

  const statuses = useMemo(() => {
    const unique = new Set<string>();
    safeListings.forEach((item) => {
      if (item.status?.trim()) unique.add(item.status.trim());
    });
    return ['All', ...Array.from(unique)];
  }, [safeListings]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedType !== 'All') count += 1;
    if (selectedStatus !== 'All') count += 1;
    if (selectedLocation !== 'All') count += 1;
    if (selectedBudget !== 'all') count += 1;
    return count;
  }, [selectedType, selectedStatus, selectedLocation, selectedBudget]);

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = safeListings.filter((item) => {
      const matchesSearch =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.location?.toLowerCase().includes(q) ||
        item.property_type?.toLowerCase().includes(q) ||
        String(item.id ?? '').toLowerCase().includes(q);

      const matchesType =
        selectedType === 'All' || item.property_type?.toLowerCase() === selectedType.toLowerCase();

      const matchesStatus =
        selectedStatus === 'All' || item.status?.toLowerCase() === selectedStatus.toLowerCase();

      const matchesLoc =
        selectedLocation === 'All' ||
        item.location?.toLowerCase().includes(selectedLocation.toLowerCase());

      const matchesPrice = matchesBudget(item.price, selectedBudget);

      return matchesSearch && matchesType && matchesStatus && matchesLoc && matchesPrice;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    }
    return list;
  }, [
    safeListings,
    searchQuery,
    selectedType,
    selectedStatus,
    selectedLocation,
    selectedBudget,
    sortBy,
  ]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedType('All');
    setSelectedStatus('All');
    setSelectedLocation('All');
    setSelectedBudget('all');
    setSortBy('featured');
  };

  const activeBudgetLabel =
    BUDGET_OPTIONS.find((b) => b.id === selectedBudget)?.label ?? '';

  return (
    <div>
      {/* Compact Filter Bar + Collapsible Drawer */}
      <div className="rounded-3xl bg-white border border-emerald-brand/15 p-3.5 sm:p-4 shadow-sm mb-6">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-warm absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, barangay, city, province, or code..."
              className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-pearl border border-border-warm focus:border-emerald-brand focus:bg-white focus:outline-none text-sm text-charcoal placeholder:text-slate-warm/75 transition-colors"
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

          {/* Filter Toggle + Sort Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setFiltersOpen((prev) => !prev)}
              aria-expanded={filtersOpen}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-sm font-bold transition-all cursor-pointer ${
                filtersOpen || activeFilterCount > 0
                  ? 'bg-forest-deep text-white border-forest-deep shadow-xs'
                  : 'bg-pearl hover:bg-emerald-brand/10 text-charcoal border-border-warm hover:border-emerald-brand/40'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-amber-300 text-forest-deep text-xs font-extrabold">
                  {activeFilterCount}
                </span>
              )}
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  filtersOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <select
              aria-label="Sort properties"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3.5 py-2.5 rounded-2xl bg-pearl border border-border-warm focus:border-emerald-brand focus:outline-none text-sm font-bold text-charcoal cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Collapsible Detailed Filter Options */}
        {filtersOpen && (
          <div className="mt-4 pt-4 border-t border-border-warm space-y-5">
            {/* Row 1: Property Type & Status */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-warm">
                  Property Type
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-pearl border border-border-warm focus:border-emerald-brand focus:outline-none text-sm font-semibold text-charcoal"
                >
                  {propertyTypes.map((type) => (
                    <option key={type} value={type}>
                      {type === 'All' ? 'All Property Types' : type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-warm">
                  Availability Status
                </label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-pearl border border-border-warm focus:border-emerald-brand focus:outline-none text-sm font-semibold text-charcoal"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status === 'All' ? 'All Statuses' : status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 2: Location Chips */}
            <div className="space-y-2">
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-warm">
                Location
              </span>
              <div className="flex flex-wrap gap-2">
                {LOCATION_CHIPS.map((loc) => {
                  const active = selectedLocation === loc;
                  return (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setSelectedLocation(loc)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-emerald-brand text-white shadow-2xs'
                          : 'bg-pearl hover:bg-emerald-brand/10 text-charcoal border border-border-warm'
                      }`}
                    >
                      {loc}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 3: Budget Pills */}
            <div className="space-y-2">
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-warm">
                Budget Range
              </span>
              <div className="flex flex-wrap gap-2">
                {BUDGET_OPTIONS.map((budget) => {
                  const active = selectedBudget === budget.id;
                  return (
                    <button
                      key={budget.id}
                      type="button"
                      onClick={() => setSelectedBudget(budget.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-emerald-brand text-white shadow-2xs'
                          : 'bg-pearl hover:bg-emerald-brand/10 text-charcoal border border-border-warm'
                      }`}
                    >
                      {budget.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Drawer Footer Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-border-warm">
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-warm hover:text-charcoal cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset all</span>
              </button>

              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="px-4 py-2 rounded-full bg-forest-deep hover:bg-emerald-brand text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Show {filteredListings.length}{' '}
                {filteredListings.length === 1 ? 'Property' : 'Properties'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Results Count & Active Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <p className="text-sm font-semibold text-slate-warm">
          Showing <strong className="text-charcoal">{filteredListings.length}</strong>{' '}
          {filteredListings.length === 1 ? 'property' : 'properties'}
        </p>

        {(activeFilterCount > 0 || searchQuery.trim() !== '') && (
          <div className="flex flex-wrap items-center gap-2">
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-brand/10 text-forest-deep text-xs font-bold cursor-pointer"
              >
                <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {selectedLocation !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedLocation('All')}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-brand/10 text-forest-deep text-xs font-bold cursor-pointer"
              >
                <span>{selectedLocation}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {selectedType !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedType('All')}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-brand/10 text-forest-deep text-xs font-bold cursor-pointer"
              >
                <span>{selectedType}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {selectedStatus !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedStatus('All')}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-brand/10 text-forest-deep text-xs font-bold cursor-pointer"
              >
                <span>{selectedStatus}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {selectedBudget !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedBudget('all')}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-brand/10 text-forest-deep text-xs font-bold cursor-pointer"
              >
                <span>{activeBudgetLabel}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs font-bold text-slate-warm hover:text-charcoal underline ml-1 cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Property Cards Grid */}
      {filteredListings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing) => {
            const altParts = [listing.title, listing.property_type, listing.location].filter(Boolean);
            const imageAlt = altParts.join(' in ') || 'Property listing';

            return (
              <article
                key={String(listing.id)}
                className="group rounded-3xl bg-white border border-emerald-brand/15 hover:border-emerald-brand/40 overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <Link
                    href={`/properties/${listing.slug}`}
                    className="block relative aspect-[16/10] w-full bg-pearl overflow-hidden"
                  >
                    {listing.images?.[0] ? (
                      <img
                        src={listing.images[0]}
                        alt={imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-warm">
                        <Building2 className="w-10 h-10 text-emerald-brand/40" />
                      </div>
                    )}

                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      {listing.status && (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-brand text-white text-[11px] font-bold shadow-xs">
                          {listing.status}
                        </span>
                      )}
                      {listing.property_type && (
                        <span className="px-2.5 py-1 rounded-full bg-forest-deep/90 text-white text-[11px] font-bold shadow-xs">
                          {listing.property_type}
                        </span>
                      )}
                    </div>
                  </Link>

                  <div className="p-5 space-y-2.5">
                    <p className="font-heading text-xl font-extrabold text-forest-deep">
                      {formatPHP(listing.price)}
                    </p>
                    <h3 className="font-heading text-lg font-extrabold text-charcoal leading-snug line-clamp-2">
                      <Link href={`/properties/${listing.slug}`} className="hover:text-emerald-brand">
                        {listing.title}
                      </Link>
                    </h3>
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-warm">
                      <MapPin className="w-3.5 h-3.5 text-emerald-brand shrink-0" />
                      <span className="line-clamp-1">{listing.location}</span>
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2 border-t border-border-warm/60">
                  <Link
                    href={`/properties/${listing.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-forest-deep hover:text-emerald-brand"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEmailModal(listing.title)}
                      aria-label={`Email inquiry for ${listing.title}`}
                      className="p-2 rounded-full bg-pearl hover:bg-emerald-brand/10 border border-border-warm text-charcoal transition-colors cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5 text-emerald-brand" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openMessengerModal(listing.title)}
                      aria-label={`Messenger inquiry for ${listing.title}`}
                      className="p-2 rounded-full bg-emerald-brand hover:bg-forest-deep text-white transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-border-warm p-10 text-center space-y-3">
          <p className="text-sm font-bold text-charcoal">No matching properties found</p>
          <p className="text-xs text-slate-warm">
            Try clearing one or more filters or searching by another city or barangay.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-brand text-white text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}

