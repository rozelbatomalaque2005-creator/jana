'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Home,
  Laptop,
  Mail,
  MapPin,
  MessageCircle,
  Quote,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
} from 'lucide-react';
import { formatPHP, Listing } from '@/types/listing';
import { useContactModal } from './ContactModalProvider';

interface InteractiveClientHeroProps {
  listings: Listing[];
}

type DeviceFocus = 'all' | 'laptop' | 'mobile';

const SAMPLE_TESTIMONIALS = [
  {
    quote:
      'Jana guided us smoothly from initial site viewing in Cebu to reservation and documentation. Every detail was clear and responsive.',
    client: 'Clarissa Mendoza',
    role: 'Homebuyer • Cebu City',
  },
  {
    quote:
      'Helpful, transparent, and knowledgeable about local subdivisions and financing options. Made finding the right family lot stress-free.',
    client: 'Paolo & Denise Villanueva',
    role: 'Lot Buyers • Talisay & Mandaue',
  },
  {
    quote:
      'Prompt updates, accurate property comparisons, and genuine client care even for inquiries arranged remotely.',
    client: 'Kenneth Uy',
    role: 'Condominium Investor',
  },
];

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

export default function InteractiveClientHero({ listings }: InteractiveClientHeroProps) {
  const { openEmailModal } = useContactModal();

  const spotlightListings = useMemo(() => {
    const featured = listings.filter((item) => item.is_featured);
    return featured.length > 0 ? featured : listings;
  }, [listings]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [deviceFocus, setDeviceFocus] = useState<DeviceFocus>('all');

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

  const handlePrevProperty = () => {
    if (spotlightListings.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + spotlightListings.length) % spotlightListings.length);
  };

  const handleNextProperty = () => {
    if (spotlightListings.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % spotlightListings.length);
  };

  const activeTestimonial = SAMPLE_TESTIMONIALS[testimonialIndex];

  return (
    <div className="bg-pearl text-charcoal overflow-x-clip">
      {/* 1. Top Intro Header with Architectural Grid Background & Bottom Fade */}
      <section className="relative overflow-hidden bg-arch-grid border-b border-emerald-brand/10 -mt-16 pt-28 pb-16 sm:pt-32 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-pearl to-transparent"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-emerald-brand/25 shadow-2xs text-forest-deep text-xs font-bold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <ShieldCheck className="w-4 h-4 text-emerald-brand" />
                <span>Real Estate Salesperson &bull; PRC License No. 018492</span>
              </div>

              <h1 className="animate-fade-up-delay-1 font-heading text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight text-charcoal leading-[1.06]">
                Hey, I&apos;m{' '}
                <span className="bg-gradient-to-r from-forest-deep via-emerald-brand to-teal-600 bg-clip-text text-transparent">
                  Jana Tan
                </span>
              </h1>

              <p className="animate-fade-up-delay-2 text-base sm:text-lg text-slate-warm max-w-xl leading-relaxed">
                Helping buyers, families, and investors discover residential homes, lots, and condominiums across{' '}
                <strong className="text-charcoal font-semibold">Cebu and the Philippines</strong> with transparent guidance from first inquiry to turnover.
              </p>

              <div className="animate-fade-up-delay-2 flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="#listings"
                  className="btn-shimmer group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-emerald-brand to-teal-600 hover:from-forest-deep hover:to-emerald-brand text-white text-sm font-bold shadow-md shadow-emerald-brand/25 hover:shadow-lg hover:shadow-emerald-brand/30 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>Explore Listings</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-up-delay-1">
              <div className="relative group w-72 sm:w-80">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-t-[11rem] rounded-b-[2.5rem] bg-gradient-to-tr from-emerald-brand/25 via-teal-400/15 to-amber-300/25 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div
                  aria-hidden="true"
                  className="absolute top-3 -right-3 w-full h-full rounded-t-[10rem] rounded-b-[2rem] border border-emerald-brand/30 bg-gradient-to-b from-emerald-brand/10 to-amber-300/10 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                />

                <div className="relative rounded-t-[10rem] rounded-b-[2rem] p-2 bg-gradient-to-b from-white via-emerald-50/80 to-emerald-brand/15 border border-emerald-brand/25 shadow-xl shadow-forest-deep/10 transition-transform duration-500 group-hover:-translate-y-1.5">
                  <div className="relative h-84 sm:h-96 w-full rounded-t-[9.4rem] rounded-b-[1.6rem] overflow-hidden bg-pearl">
                    <img
                      src="/client-portrait.png"
                      alt="Jana Tan, Licensed Real Estate Salesperson"
                      className="w-full h-full object-cover object-top select-none transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-deep/65 via-forest-deep/20 to-transparent"
                    />
                  </div>

                  <div className="mt-2.5 px-3 py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-emerald-brand/15 flex items-center justify-between gap-2 shadow-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                      <span className="text-xs font-extrabold text-charcoal truncate">
                        Jana Tan
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/35 text-[10px] font-extrabold uppercase tracking-wider text-amber-900 shrink-0">
                      <Sparkles className="w-3 h-3 text-amber-600" />
                      PRC 018492
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Rich Multi-Gradient Forest-Emerald Accreditation Band with CERB Watermark */}
      <section
        id="about"
        className="relative overflow-hidden bg-gradient-to-br from-[#0B3B24] via-forest-deep to-[#0F5132] text-white py-16 sm:py-22"
      >
        {/* Subtle CERB Logo Watermark Inside the Green Container */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center md:justify-end md:pr-12"
        >
          <img
            src="/cerb.png"
            alt=""
            className="w-72 sm:w-96 lg:w-[28rem] h-auto object-contain opacity-[0.09] brightness-0 invert select-none"
          />
        </div>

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
                    alt="Jana Tan accredited with Cebu Realty and Brokerage"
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
                  Jana Tan &bull; Cebu Realty and Brokerage
                </h2>
                <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed max-w-2xl">
                  Jana Tan is an accredited real estate salesperson under{' '}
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
                  <p className="text-sm font-bold text-white">PRC No. 29752 &bull; Broker #0001366</p>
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
                  alt="List or inquire about a property with Jana Tan"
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

      {/* 5. Enhanced MacBook & Mobile Responsive Showcase */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B3B24] via-forest-deep to-[#0F5132] text-white py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 76% 35%, rgba(52, 211, 153, 0.24) 0%, transparent 48%), radial-gradient(circle at 18% 82%, rgba(251, 191, 36, 0.15) 0%, transparent 42%)',
          }}
        />

        <RevealSection className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-400/15 border border-emerald-300/25 text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                Laptop &amp; Mobile Ready
              </span>

              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Seamless Access on MacBook &amp; Mobile
              </h2>

              <p className="text-sm sm:text-base text-emerald-50/85 leading-relaxed">
                Compare homes, inspect property photos and specs, and message or email Jana effortlessly whether you&apos;re on a laptop at home or on your phone during site tours.
              </p>

              {/* Interactive Device Focus Controls */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setDeviceFocus('all')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    deviceFocus === 'all'
                      ? 'bg-amber-300 text-forest-deep shadow-xs'
                      : 'bg-white/10 text-white/80 hover:bg-white/15'
                  }`}
                >
                  Both Devices
                </button>
                <button
                  type="button"
                  onClick={() => setDeviceFocus('laptop')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    deviceFocus === 'laptop'
                      ? 'bg-amber-300 text-forest-deep shadow-xs'
                      : 'bg-white/10 text-white/80 hover:bg-white/15'
                  }`}
                >
                  <Laptop className="w-3.5 h-3.5" />
                  <span>MacBook</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeviceFocus('mobile')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    deviceFocus === 'mobile'
                      ? 'bg-amber-300 text-forest-deep shadow-xs'
                      : 'bg-white/10 text-white/80 hover:bg-white/15'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="#listings"
                  className="btn-shimmer inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-amber-300 text-forest-deep text-sm font-bold shadow-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Explore Listings</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEmailModal()}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-bold transition-all duration-300 cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-emerald-300" />
                  <span>Quick Inquiry</span>
                </button>
              </div>
            </div>

            {/* Overlapping MacBook + iPhone Showcase */}
            <div className="lg:col-span-7">
              <div className="relative pt-4 pb-8 sm:pb-10 pr-2 sm:pr-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-3xl bg-gradient-to-tr from-emerald-400/20 via-teal-300/10 to-amber-300/20 blur-2xl"
                />

                {/* MacBook Frame */}
                <div
                  className={`relative z-10 transition-all duration-500 ${
                    deviceFocus === 'laptop'
                      ? 'scale-[1.03] -translate-y-1'
                      : deviceFocus === 'mobile'
                      ? 'opacity-70 scale-[0.97]'
                      : 'hover:-translate-y-1'
                  }`}
                >
                  <img
                    src="/mackbook.PNG"
                    alt="Jana Tan real estate portfolio displayed on a MacBook"
                    className="w-full h-auto object-contain drop-shadow-2xl select-none"
                  />
                </div>

                {/* Overlapping Mobile Frame */}
                <div
                  className={`absolute bottom-0 right-0 sm:right-2 z-20 w-28 sm:w-36 md:w-40 transition-all duration-500 ${
                    deviceFocus === 'mobile'
                      ? 'scale-110 -translate-y-2 rotate-0'
                      : deviceFocus === 'laptop'
                      ? 'opacity-75 scale-95 rotate-3'
                      : 'rotate-3 hover:rotate-0 hover:-translate-y-1.5'
                  }`}
                >
                  <div className="rounded-3xl bg-white/10 backdrop-blur-xs p-1.5 border border-white/25 shadow-2xl">
                    <img
                      src="/iphone15.png"
                      alt="Jana Tan real estate portfolio displayed on iPhone"
                      className="w-full h-auto object-contain drop-shadow-xl animate-float-slow select-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 6. Client Feedback & Vibrant Direct Inquiry Band */}
      <section className="py-16 sm:py-22 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <RevealSection className="rounded-3xl bg-white border border-emerald-brand/15 p-7 sm:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-brand">
                Client Feedback &bull; Sample Quotes
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-charcoal mt-1">
                What Clients Say
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIndex(
                    (prev) => (prev - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length
                  )
                }
                aria-label="Previous testimonial"
                className="w-9 h-9 rounded-full bg-pearl border border-border-warm hover:border-emerald-brand hover:bg-emerald-brand hover:text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setTestimonialIndex((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length)
                }
                aria-label="Next testimonial"
                className="w-9 h-9 rounded-full bg-pearl border border-border-warm hover:border-emerald-brand hover:bg-emerald-brand hover:text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-pearl via-emerald-50/45 to-pearl border border-emerald-brand/15 p-6 sm:p-8 space-y-4 transition-all duration-300">
            <div className="flex items-center justify-between">
              <Quote className="w-7 h-7 text-emerald-brand" />
              <div className="flex items-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
            </div>
            <p className="text-base sm:text-lg text-charcoal font-medium leading-relaxed">
              &ldquo;{activeTestimonial.quote}&rdquo;
            </p>
            <div className="flex items-center gap-2 pt-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-brand" />
              <div>
                <p className="font-heading font-bold text-sm text-charcoal">
                  {activeTestimonial.client}
                </p>
                <p className="text-xs font-semibold text-slate-warm">{activeTestimonial.role}</p>
              </div>
            </div>
          </div>
        </RevealSection>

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
                href="https://m.me/janatanrealty"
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