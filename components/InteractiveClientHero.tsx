'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Building2,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { formatPHP, Listing } from '@/types/listing';
import { useContactModal } from './ContactModalProvider';

interface InteractiveClientHeroProps {
  listings: Listing[];
}

interface MappedListing extends Listing {
  latitude?: number | null;
  longitude?: number | null;
  exact_address?: string | null;
}

function RevealSection({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function getListingMapDetails(item: MappedListing) {
  const loc = item.location.toLowerCase();
  let coords = '10.3157,123.8854'; // Cebu City default

  if (loc.includes('sambag')) {
    coords = '10.3046,123.8924';
  } else if (loc.includes('consolacion')) {
    coords = '10.3765,123.9576';
  } else if (loc.includes('liloan')) {
    coords = '10.4008,123.9986';
  } else if (loc.includes('marigondon') || loc.includes('lapu-lapu') || loc.includes('mactan')) {
    coords = loc.includes('marigondon') ? '10.2683,123.9686' : '10.3103,123.9494';
  } else if (loc.includes('canduman') || loc.includes('mandaue') || loc.includes('talamban')) {
    coords = loc.includes('canduman') ? '10.3712,123.9277' : '10.3333,123.9333';
  } else if (loc.includes('talisay') || loc.includes('minglanilla') || loc.includes('jaclupan')) {
    coords = loc.includes('minglanilla') ? '10.2449,123.7963' : '10.2546,123.8414';
  } else if (loc.includes('bohol') || loc.includes('panglao') || loc.includes('tagbilaran')) {
    coords = loc.includes('panglao') ? '9.5792,123.7745' : '9.6500,123.8500';
  }

  const hasExactCoords =
    typeof item.latitude === 'number' && typeof item.longitude === 'number';
  const finalCoords = hasExactCoords ? `${item.latitude},${item.longitude}` : coords;
  const pinQuery = item.exact_address || `${item.location}, Philippines`;

  const encodedPin = encodeURIComponent(
    hasExactCoords ? `${item.latitude},${item.longitude} (${item.title})` : pinQuery
  );

  return {
    embedUrl: `https://maps.google.com/maps?q=${encodedPin}&ll=${finalCoords}&z=14&output=embed`,
    externalUrl: hasExactCoords
      ? `https://www.google.com/maps/search/?api=1&query=${item.latitude},${item.longitude}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pinQuery)}`,
  };
}

export default function InteractiveClientHero({ listings }: InteractiveClientHeroProps) {
  const { openEmailModal } = useContactModal();

  const spotlightListings = useMemo(() => {
    const featured = listings.filter((item) => item.is_featured);
    return featured.length > 0 ? featured : listings;
  }, [listings]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedMapIndex, setSelectedMapIndex] = useState(0);

  useEffect(() => {
    if (spotlightListings.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % spotlightListings.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [spotlightListings.length, isPaused]);

  const currentProperty =
    spotlightListings.length > 0
      ? spotlightListings[activeIndex % spotlightListings.length]
      : null;

  const mappedListings = listings as MappedListing[];
  const activeMapProperty =
    mappedListings.length > 0
      ? mappedListings[selectedMapIndex % mappedListings.length]
      : null;

  const activeMapData = activeMapProperty
    ? getListingMapDetails(activeMapProperty)
    : {
        embedUrl:
          'https://maps.google.com/maps?q=Cebu%20City%2C%20Philippines&ll=10.3157,123.8854&z=11&output=embed',
        externalUrl: 'https://www.google.com/maps/search/?api=1&query=Cebu+City+Philippines',
      };

  const handlePrevProperty = () => {
    if (spotlightListings.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + spotlightListings.length) % spotlightListings.length);
  };

  const handleNextProperty = () => {
    if (spotlightListings.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % spotlightListings.length);
  };

  return (
    <div className="bg-pearl text-charcoal overflow-x-clip">
      {/* 1. Top Intro Header with Architectural Grid Background & Bottom Fade */}
      <section className="relative overflow-hidden bg-arch-grid border-b border-emerald-brand/10 -mt-16 pt-28 pb-20 sm:pt-32 sm:pb-26 lg:min-h-[84vh] lg:flex lg:items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-emerald-brand/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-1/4 h-96 w-96 rounded-full bg-amber-300/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-pearl to-transparent"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6 lg:-mt-8">
              <div className="animate-fade-up inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 backdrop-blur-xs border border-emerald-brand/25 shadow-xs text-forest-deep text-xs sm:text-sm font-bold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <ShieldCheck className="w-4 h-4 text-emerald-brand" />
                <span>Real Estate Salesperson &bull; PRC License No. 29752</span>
              </div>

              <h1 className="animate-fade-up-delay-1 font-heading text-5xl sm:text-6xl lg:text-[4.25rem] xl:text-[4.65rem] font-extrabold tracking-tight text-charcoal leading-[1.04]">
                Hey, I&apos;m{' '}
                <span className="bg-gradient-to-r from-forest-deep via-emerald-brand to-teal-600 bg-clip-text text-transparent">
                  Jana Abe
                </span>
              </h1>

              <p className="animate-fade-up-delay-2 text-base sm:text-lg lg:text-xl text-slate-warm max-w-2xl leading-relaxed">
                Helping buyers, families, and investors discover residential homes, lots, and condominiums across{' '}
                <strong className="text-charcoal font-semibold">Cebu and the Philippines</strong> with transparent guidance from first inquiry to turnover.
              </p>

              <div className="animate-fade-up-delay-2 flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="#listings"
                  className="btn-shimmer group inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-emerald-brand to-teal-600 hover:from-forest-deep hover:to-emerald-brand text-white text-sm sm:text-base font-bold shadow-lg shadow-emerald-brand/25 hover:shadow-xl hover:shadow-emerald-brand/30 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>Explore Listings</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </div>

              <div className="animate-fade-up-delay-2 flex flex-wrap items-center gap-2 pt-1 text-xs font-bold">
                <Link
                  href="/house-for-sale-cebu"
                  className="px-3 py-1.5 rounded-full bg-white/85 hover:bg-white border border-border-warm hover:border-emerald-brand/40 text-charcoal transition-colors"
                >
                  House for Sale in Cebu
                </Link>
                <Link
                  href="/house-for-sale-consolacion"
                  className="px-3 py-1.5 rounded-full bg-white/85 hover:bg-white border border-border-warm hover:border-emerald-brand/40 text-charcoal transition-colors"
                >
                  Consolacion Homes
                </Link>
                <Link
                  href="/condo-for-rent"
                  className="px-3 py-1.5 rounded-full bg-white/85 hover:bg-white border border-border-warm hover:border-emerald-brand/40 text-charcoal transition-colors"
                >
                  Condo for Rent
                </Link>
                <Link
                  href="/properties-in-bohol"
                  className="px-3 py-1.5 rounded-full bg-white/85 hover:bg-white border border-border-warm hover:border-emerald-brand/40 text-charcoal transition-colors"
                >
                  Bohol Properties
                </Link>
              </div>
            </div>

            {/* Right Column: Enlarged Arch Portrait Frame */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-up-delay-1">
              <div className="relative group w-80 sm:w-[22.5rem] lg:w-[24.5rem]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-5 rounded-t-[12.5rem] rounded-b-[2.75rem] bg-gradient-to-tr from-emerald-brand/25 via-teal-400/15 to-amber-300/25 blur-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div
                  aria-hidden="true"
                  className="absolute top-3.5 -right-3.5 w-full h-full rounded-t-[11.5rem] rounded-b-[2.25rem] border border-emerald-brand/30 bg-gradient-to-b from-emerald-brand/10 to-amber-300/10 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
                />

                <div className="relative rounded-t-[11.5rem] rounded-b-[2.25rem] p-2.5 bg-gradient-to-b from-white via-emerald-50/80 to-emerald-brand/15 border border-emerald-brand/25 shadow-xl shadow-forest-deep/10 transition-transform duration-500 group-hover:-translate-y-1.5">
                  <div className="relative h-96 sm:h-[27rem] lg:h-[29rem] w-full rounded-t-[10.8rem] rounded-b-[1.85rem] overflow-hidden bg-pearl">
                    <img
                      src="/client-portrait.png"
                      alt="Jana Abe, PRC Accredited Real Estate Salesperson"
                      className="w-full h-full object-cover object-top select-none transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forest-deep/65 via-forest-deep/20 to-transparent"
                    />
                  </div>

                  <div className="mt-3 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-emerald-brand/15 flex items-center justify-between gap-2 shadow-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                      <span className="text-xs sm:text-sm font-extrabold text-charcoal truncate">
                        Jana Abe
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/35 text-[11px] font-extrabold uppercase tracking-wider text-amber-900 shrink-0">
                      <Sparkles className="w-3 h-3 text-amber-600" />
                      PRC 29752
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Rich Multi-Gradient Forest-Emerald Accreditation Band */}
      <section
        id="about"
        className="relative overflow-hidden bg-gradient-to-br from-[#0B3B24] via-forest-deep to-[#0F5132] text-white py-16 sm:py-22"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 25%, rgba(52, 211, 153, 0.22) 0%, transparent 45%), radial-gradient(circle at 88% 80%, rgba(251, 191, 36, 0.14) 0%, transparent 42%)',
          }}
        />

        <RevealSection className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <div className="group relative w-58 sm:w-64 rounded-t-[8rem] rounded-b-3xl bg-gradient-to-b from-white/15 to-emerald-400/10 border border-white/20 p-2 overflow-hidden shadow-2xl shadow-black/25">
                <div className="h-60 w-full rounded-t-[7.4rem] rounded-b-2xl overflow-hidden">
                  <img
                    src="/client-portrait.png"
                    alt="Jana Abe accredited with Cebu Realty and Brokerage"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-300/25 text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">
                  <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                  Brokerage Accreditation
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Jana Abe &bull; Cebu Realty and Brokerage
                </h2>
                <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed max-w-2xl">
                  Jana Abe is an accredited real estate salesperson under{' '}
                  <strong className="text-amber-300 font-semibold">
                    Cebu Realty and Brokerage
                  </strong>
                  , assisting buyers and investors with trusted guidance, clear property comparisons, and dependable support across Cebu and Bohol.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
                <div className="rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-xs border border-white/15 p-4 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
                    <Building2 className="w-4 h-4" />
                    <span>Accredited Firm</span>
                  </div>
                  <p className="text-sm font-bold text-white">Cebu Realty &amp; Brokerage</p>
                </div>

                <div className="rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-xs border border-white/15 p-4 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
                    <Award className="w-4 h-4" />
                    <span>Credentials</span>
                  </div>
                  <p className="text-sm font-bold text-white">PRC No. 29752 &bull; Broker #001366</p>
                </div>

                <div className="rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-xs border border-white/15 p-4 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-2 text-teal-200 text-xs font-bold uppercase tracking-wider mb-1">
                    <Home className="w-4 h-4" />
                    <span>Coverage &amp; Focus</span>
                  </div>
                  <p className="text-sm font-bold text-white">Cebu, Bohol &amp; PH Markets</p>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 3. Feature Properties Interactive Spotlight */}
      <section className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-brand">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Spotlight Selection
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-charcoal tracking-tight mt-1">
                Feature Properties
              </h2>
            </div>

            {spotlightListings.length > 1 && (
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-bold text-slate-warm mr-1">
                  {activeIndex + 1} / {spotlightListings.length}
                </span>
                <button
                  type="button"
                  onClick={handlePrevProperty}
                  aria-label="Previous featured property"
                  className="w-10 h-10 rounded-full bg-white border border-border-warm hover:border-emerald-brand hover:bg-emerald-brand hover:text-white text-charcoal flex items-center justify-center shadow-2xs transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextProperty}
                  aria-label="Next featured property"
                  className="w-10 h-10 rounded-full bg-white border border-border-warm hover:border-emerald-brand hover:bg-emerald-brand hover:text-white text-charcoal flex items-center justify-center shadow-2xs transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {currentProperty ? (
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="rounded-3xl bg-white border border-emerald-brand/15 p-6 sm:p-8 lg:p-10 shadow-lg shadow-forest-deep/5 transition-all duration-500 hover:border-emerald-brand/35"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-emerald-brand/15 to-teal-500/15 text-forest-deep text-xs font-bold">
                      {currentProperty.property_type}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-900 text-xs font-bold">
                      {currentProperty.status}
                    </span>
                  </div>

                  <p className="font-heading text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-forest-deep to-emerald-brand bg-clip-text text-transparent">
                    {formatPHP(currentProperty.price)}
                  </p>

                  <h3 className="font-heading text-2xl font-extrabold text-charcoal leading-snug">
                    {currentProperty.title}
                  </h3>

                  <p className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-warm">
                    <MapPin className="w-4 h-4 text-emerald-brand shrink-0" />
                    <span>{currentProperty.location}</span>
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1 text-xs font-semibold text-charcoal">
                    {currentProperty.bedrooms && (
                      <span className="px-3 py-1.5 rounded-xl bg-pearl border border-border-warm">
                        {currentProperty.bedrooms}
                      </span>
                    )}
                    {currentProperty.bathrooms && (
                      <span className="px-3 py-1.5 rounded-xl bg-pearl border border-border-warm">
                        {currentProperty.bathrooms}
                      </span>
                    )}
                    {currentProperty.floor_area && (
                      <span className="px-3 py-1.5 rounded-xl bg-pearl border border-border-warm">
                        Floor: {currentProperty.floor_area}
                      </span>
                    )}
                    {currentProperty.lot_area && (
                      <span className="px-3 py-1.5 rounded-xl bg-pearl border border-border-warm">
                        Lot: {currentProperty.lot_area}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    <Link
                      href={`/properties/${currentProperty.slug}`}
                      className="btn-shimmer group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-forest-deep to-emerald-brand hover:from-emerald-brand hover:to-teal-600 text-white text-sm font-bold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <span>View Listing</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => openEmailModal(currentProperty.title)}
                      className="group inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-pearl hover:bg-emerald-brand/10 border border-border-warm hover:border-emerald-brand/40 text-charcoal text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Mail className="w-4 h-4 text-emerald-brand transition-transform group-hover:scale-110" />
                      <span>Inquire</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <Link
                    href={`/properties/${currentProperty.slug}`}
                    className="block relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-pearl border border-border-warm group shadow-sm"
                  >
                    {currentProperty.images && currentProperty.images[0] ? (
                      <img
                        src={currentProperty.images[0]}
                        alt={currentProperty.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-warm">
                        <Building2 className="w-10 h-10 text-emerald-brand/40" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 text-forest-deep text-xs font-bold shadow-sm">
                        Open Full Property Gallery
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>

                  {spotlightListings.length > 1 && (
                    <div className="flex items-center justify-center gap-2 pt-1">
                      {spotlightListings.map((item, idx) => (
                        <button
                          key={String(item.id)}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Show ${item.title}`}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === activeIndex
                              ? 'w-8 bg-emerald-brand'
                              : 'w-2 bg-border-warm hover:bg-emerald-brand/40'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl bg-white border border-border-warm p-10 text-center">
              <p className="text-sm font-semibold text-slate-warm">
                Featured listings will appear here as soon as properties are added to Supabase.
              </p>
            </div>
          )}
        </RevealSection>
      </section>

      {/* 4. Three Arched Advisory Cards with Interactive Hover Elevation */}
      <section className="py-16 sm:py-22 bg-gradient-to-b from-white via-emerald-50/35 to-white border-y border-border-warm">
        <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-brand">
              How We Can Work Together
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-charcoal tracking-tight mt-1">
              Tailored Real Estate Guidance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <div className="group rounded-t-[7rem] rounded-b-3xl bg-pearl border border-border-warm hover:border-emerald-brand/45 p-6 pt-8 text-center flex flex-col justify-between space-y-5 shadow-2xs hover:shadow-xl hover:shadow-emerald-brand/10 hover:-translate-y-2 transition-all duration-500">
              <div className="h-44 rounded-t-[5.5rem] rounded-b-2xl overflow-hidden bg-emerald-brand/10">
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80"
                  alt="Buy a property in Cebu and the Philippines"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="space-y-2 px-2">
                <h3 className="font-heading text-xl font-extrabold text-charcoal">Buy a Property</h3>
                <p className="text-sm text-slate-warm">
                  Explore residential houses, lots, and condominiums matched to your budget and lifestyle.
                </p>
              </div>
              <Link
                href="#listings"
                className="btn-shimmer inline-flex items-center justify-center gap-1.5 mx-auto px-5 py-2.5 rounded-full bg-emerald-brand hover:bg-forest-deep text-white text-xs font-bold transition-all duration-300"
              >
                <span>Browse Catalog</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="group rounded-t-[7rem] rounded-b-3xl bg-gradient-to-b from-forest-deep to-[#0B3B24] text-white p-6 pt-8 text-center flex flex-col justify-between space-y-5 shadow-lg shadow-forest-deep/20 hover:shadow-2xl hover:shadow-forest-deep/30 hover:-translate-y-2 transition-all duration-500">
              <div className="h-44 rounded-t-[5.5rem] rounded-b-2xl overflow-hidden bg-white/10 ring-1 ring-white/15">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
                  alt="Request property details and payment options from Jana Abe"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="space-y-2 px-2">
                <h3 className="font-heading text-xl font-extrabold text-white">Request Details</h3>
                <p className="text-sm text-emerald-100/85">
                  Ask for availability, sample payment breakdowns, or developer/seller requirements.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openEmailModal()}
                className="btn-shimmer inline-flex items-center justify-center gap-1.5 mx-auto px-5 py-2.5 rounded-full bg-gradient-to-r from-white to-emerald-50 hover:from-amber-300 hover:to-amber-200 text-forest-deep text-xs font-bold transition-all duration-300 cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Inquiry</span>
              </button>
            </div>

            <div className="group rounded-t-[7rem] rounded-b-3xl bg-pearl border border-border-warm hover:border-emerald-brand/45 p-6 pt-8 text-center flex flex-col justify-between space-y-5 shadow-2xs hover:shadow-xl hover:shadow-emerald-brand/10 hover:-translate-y-2 transition-all duration-500">
              <div className="h-44 rounded-t-[5.5rem] rounded-b-2xl overflow-hidden bg-emerald-brand/10">
                <img
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80"
                  alt="Schedule a property viewing"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="space-y-2 px-2">
                <h3 className="font-heading text-xl font-extrabold text-charcoal">Site Viewings</h3>
                <p className="text-sm text-slate-warm">
                  Coordinate on-site tours or virtual walkthroughs for shortlisted listings.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openEmailModal(currentProperty?.title)}
                className="inline-flex items-center justify-center gap-1.5 mx-auto px-5 py-2.5 rounded-full bg-white hover:bg-emerald-brand hover:text-white border border-border-warm hover:border-emerald-brand text-charcoal text-xs font-bold transition-all duration-300 cursor-pointer"
              >
                <span>Book a Viewing</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 5. Brokerage Brand + Interactive Property Coverage Map */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B3B24] via-forest-deep to-[#0F5132] text-white py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 top-1/2 -translate-y-1/2 flex items-center justify-start"
        >
          <img
            src="/cerb.png"
            alt=""
            className="w-80 sm:w-[26rem] lg:w-[32rem] h-auto object-contain opacity-[0.08] brightness-0 invert select-none"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 76% 35%, rgba(52, 211, 153, 0.22) 0%, transparent 48%), radial-gradient(circle at 18% 82%, rgba(251, 191, 36, 0.14) 0%, transparent 42%)',
          }}
        />

        <RevealSection className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Side: Client Profile Card + Brokerage Credentials + Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-white/10 backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl space-y-6">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-400/15 border border-emerald-300/25 text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">
                  <Building2 className="w-3.5 h-3.5 text-amber-300" />
                  <span>Cebu Realty &amp; Brokerage</span>
                </div>

                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-t-[4rem] rounded-b-2xl overflow-hidden border-2 border-emerald-300/60 bg-pearl shrink-0 shadow-md">
                    <img
                      src="/client-portrait.png"
                      alt="Jana Abe, Licensed Real Estate Salesperson"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-300/20 border border-amber-300/35 text-[11px] font-bold text-amber-200">
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span>PRC No. 29752 &bull; Broker #001366</span>
                    </span>
                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                      Jana Abe
                    </h2>
                    <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                      Active property locations across Cebu and Bohol. Tap any pin on the map to preview the listing and view details.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="rounded-2xl bg-black/15 border border-white/10 px-4 py-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/80">
                      Active Pins
                    </p>
                    <p className="text-lg font-extrabold text-white mt-0.5">
                      {mappedListings.length} {mappedListings.length === 1 ? 'Property' : 'Properties'}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-black/15 border border-white/10 px-4 py-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-200/85">
                      Coverage Area
                    </p>
                    <p className="text-lg font-extrabold text-white mt-0.5">
                      Cebu &amp; Bohol
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="#listings"
                  className="btn-shimmer inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-amber-300 text-forest-deep text-sm font-bold shadow-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Browse All Listings</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEmailModal(activeMapProperty?.title)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-bold transition-all duration-300 cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-emerald-300" />
                  <span>Request Pin &amp; Tour</span>
                </button>
              </div>
            </div>

            {/* Right Side: Interactive Property Location Map */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
                    <Compass className="w-3.5 h-3.5 shrink-0" />
                    <span>Property Location Map</span>
                  </span>
                  <h3 className="font-heading text-base sm:text-lg font-extrabold text-white truncate mt-0.5">
                    {activeMapProperty ? activeMapProperty.location : 'Cebu & Bohol Locations'}
                  </h3>
                </div>

                <a
                  href={activeMapData.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white hover:text-forest-deep border border-white/20 text-xs font-bold text-white transition-all shrink-0"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {mappedListings.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {mappedListings.map((item, idx) => {
                    const isSelected = idx === selectedMapIndex % mappedListings.length;
                    const shortLabel = item.location.split(',')[0].trim();
                    return (
                      <button
                        key={String(item.id)}
                        type="button"
                        onClick={() => setSelectedMapIndex(idx)}
                        title={item.location}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-amber-300 text-forest-deep shadow-sm'
                            : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
                        }`}
                      >
                        <MapPin
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isSelected ? 'text-rose-600' : 'text-emerald-300'
                          }`}
                        />
                        <span>{shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden border border-white/20 bg-pearl shadow-inner">
                <iframe
                  key={activeMapData.embedUrl}
                  title={
                    activeMapProperty
                      ? `Map location for ${activeMapProperty.title}`
                      : 'Jana Abe property coverage map'
                  }
                  src={activeMapData.embedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {activeMapProperty && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white text-charcoal p-3.5 sm:px-4 shadow-md">
                  <div className="flex items-center gap-3 min-w-0">
                    {activeMapProperty.images?.[0] ? (
                      <img
                        src={activeMapProperty.images[0]}
                        alt={activeMapProperty.title}
                        className="w-12 h-12 rounded-xl object-cover shrink-0 border border-border-warm"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-pearl flex items-center justify-center shrink-0">
                        <Navigation className="w-5 h-5 text-emerald-brand" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-emerald-brand">
                          {formatPHP(activeMapProperty.price)}
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-pearl text-slate-warm">
                          {activeMapProperty.property_type}
                        </span>
                      </div>
                      <p className="text-sm font-extrabold text-charcoal truncate">
                        {activeMapProperty.title}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/properties/${activeMapProperty.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-forest-deep hover:bg-emerald-brand text-white text-xs font-bold transition-colors shrink-0"
                  >
                    <span>View Property</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 6. Vibrant Direct Inquiry Band */}
      <section className="py-16 sm:py-22 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#0B3B24] via-forest-deep to-emerald-800 text-white px-6 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl shadow-forest-deep/15">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-emerald-400/20 blur-2xl"
            />
            <div className="relative z-10 space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                Direct Consultation
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">
                Looking for a specific home, lot, or condo?
              </h2>
              <p className="text-sm text-emerald-50/85">
                Send your preferred location, budget range, and timeline—Jana will help match options and answer your questions.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openEmailModal()}
                className="btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-amber-300 text-forest-deep text-sm font-bold shadow-md transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Email Jana</span>
              </button>
              <a
                href="https://m.me/janaabe"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-bold shadow-md transition-all duration-300 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Messenger</span>
              </a>
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  );
}