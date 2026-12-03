'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Building2, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { useContactModal } from './ContactModalProvider';
import { Listing } from '@/types/listing';

const MESSENGER_URL = 'https://m.me/janatancebu';

interface InteractiveClientHeroProps {
  listings?: Listing[];
}

export default function InteractiveClientHero({
  listings = [],
}: InteractiveClientHeroProps) {
  const { openEmailModal } = useContactModal();

  // Duplicate items so the horizontal marquee loops seamlessly
  const carouselItems =
    listings.length > 0
      ? [...listings, ...listings, ...(listings.length < 4 ? [...listings, ...listings] : [])]
      : [];

  return (
    <section
      className="relative overflow-hidden border-b border-border-warm pt-28 sm:pt-32 pb-16 sm:pb-24"
      style={{
        backgroundColor: '#FAF9F6',
        backgroundImage:
          'radial-gradient(circle at 50% 42%, rgba(24, 145, 70, 0.12) 0%, rgba(174, 209, 189, 0.14) 38%, transparent 72%), linear-gradient(to right, rgba(24, 145, 70, 0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(24, 145, 70, 0.065) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 44px 44px, 44px 44px',
        backgroundPosition: 'center center, 0 0, 0 0',
      }}
    >
      {/* Subtle Architectural Plot Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-20 left-1/4 w-[460px] h-[460px] rounded-full bg-emerald-brand/10 blur-3xl" />
        <div className="absolute top-28 right-1/5 w-[380px] h-[380px] rounded-full bg-gold/10 blur-3xl" />

        <svg
          className="absolute inset-0 w-full h-full opacity-[0.05] text-forest-deep"
          viewBox="0 0 1440 760"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="720"
            cy="390"
            r="260"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="6 6"
          />
          <path
            d="M120 150H360V310H120V150Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M120 215L240 165L360 215"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M1080 460H1320V630H1080V460Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M1080 520L1200 470L1320 520"
            stroke="currentColor"
            strokeWidth="1.25"
          />
        </svg>
      </div>

      {/* Bottom White Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-white/80 to-transparent"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* PRC License Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/95 border border-emerald-brand/25 shadow-2xs mb-5"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-brand shrink-0" />
          <span className="text-xs sm:text-sm font-semibold text-forest-deep tracking-wide">
            Real Estate Salesperson • PRC License No. 018492
          </span>
        </motion.div>

        {/* Centered Layered Name + Background Property Carousel + Cutout Portrait */}
        <div className="relative w-full max-w-6xl flex flex-col items-center justify-center pt-1 sm:pt-2">
          <motion.h1
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 select-none font-heading text-[64px] sm:text-[104px] md:text-[136px] lg:text-[156px] font-extrabold tracking-tight leading-none pointer-events-none whitespace-nowrap"
          >
            <span className="text-charcoal">Jana </span>
            <span className="bg-gradient-to-r from-emerald-brand via-jade to-gold bg-clip-text text-transparent">
              Tan
            </span>
          </motion.h1>

          {/* Background Property Cards Carousel (Only renders when client has listings) */}
          {carouselItems.length > 0 && (
            <div
              className="absolute inset-x-0 top-1/2 -translate-y-1/4 z-10 overflow-hidden py-4"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
              }}
            >
              <div className="animate-hero-marquee gap-4 sm:gap-5 px-4">
                {carouselItems.map((property, index) => {
                  const coverImage =
                    property.images && property.images.length > 0 ? property.images[0] : null;

                  return (
                    <a
                      key={`${property.id}-${index}`}
                      href="#listings"
                      className="group w-52 sm:w-60 shrink-0 rounded-2xl bg-white/85 hover:bg-white backdrop-blur-md border border-border-warm/90 hover:border-emerald-brand/40 p-2.5 shadow-sm hover:shadow-md transition-all duration-200 text-left opacity-80 hover:opacity-100"
                    >
                      <div className="relative h-28 sm:h-32 w-full rounded-xl overflow-hidden bg-mint-soft/25 mb-2 flex items-center justify-center">
                        {coverImage ? (
                          <Image
                            src={coverImage}
                            alt={property.title}
                            fill
                            sizes="240px"
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <Building2 className="w-7 h-7 text-emerald-brand/50" />
                        )}

                        {property.price && (
                          <span className="absolute bottom-2 left-2 rounded-full bg-charcoal/80 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-0.5">
                            ₱{Number(property.price).toLocaleString()}
                          </span>
                        )}
                      </div>

                      <p className="font-heading text-xs sm:text-sm font-bold text-charcoal line-clamp-1">
                        {property.title}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-slate-warm line-clamp-1">
                        <MapPin className="w-3 h-3 text-emerald-brand shrink-0" />
                        <span>{property.city || 'Metro Cebu'}</span>
                      </p>
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* Foreground Cutout Portrait (z-20 sits in front of both the name and property carousel) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative -mt-6 sm:-mt-10 md:-mt-14 w-[320px] h-[350px] sm:w-[430px] sm:h-[460px] md:w-[480px] md:h-[510px] flex items-end justify-center pointer-events-none"
          >
            <div className="relative z-20 w-[300px] h-[340px] sm:w-[410px] sm:h-[450px] md:w-[460px] md:h-[500px]">
              <Image
                src="/client-portrait (1).png"
                alt="Jana Tan — Real Estate Salesperson"
                fill
                priority
                sizes="(max-width: 640px) 300px, (max-width: 768px) 410px, 460px"
                className="object-contain object-bottom drop-shadow-[0_18px_32px_rgba(20,23,22,0.16)] select-none"
              />
            </div>
          </motion.div>
        </div>

        {/* Action Buttons Below Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-30 mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href={MESSENGER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-brand to-jade hover:from-forest hover:to-emerald-brand text-white font-semibold text-sm sm:text-base px-8 py-3.5 transition-all duration-200 shadow-md shadow-emerald-brand/20 md:hover:-translate-y-0.5 md:hover:shadow-lg md:hover:shadow-emerald-brand/35 active:translate-y-0 min-h-[52px]"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Message on Messenger</span>
          </a>

          <button
            type="button"
            onClick={() => openEmailModal()}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-mint-soft/20 text-charcoal border border-border-warm hover:border-emerald-brand/40 font-semibold text-sm sm:text-base px-8 py-3.5 transition-all duration-200 shadow-2xs md:hover:-translate-y-0.5 md:hover:shadow-md active:translate-y-0 min-h-[52px] cursor-pointer"
          >
            <Mail className="w-4 h-4 text-emerald-brand" />
            <span>Email Me</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}