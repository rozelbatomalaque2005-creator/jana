'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Mail, MessageCircle } from 'lucide-react';
import { useContactModal } from './ContactModalProvider';

const MESSENGER_URL = 'https://m.me/janatancebu';
const PROPERTY_BANNER_URL =
  'https://fulgararchitects.com/wp-content/uploads/2026/07/tropical-modern-residences-feature.webp';

export default function Footer() {
  const { openEmailModal } = useContactModal();

  return (
    <footer className="border-t border-border-warm bg-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        {/* Green CTA Rectangular Container with Property Background */}
        <div className="relative overflow-hidden rounded-3xl bg-forest-deep text-white px-6 sm:px-12 py-10 sm:py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-md">
          {/* Property Photo Background */}
          <Image
            src={PROPERTY_BANNER_URL}
            alt="Metro Cebu Modern Residence"
            fill
            className="object-cover object-center opacity-30 mix-blend-luminosity"
          />
          {/* Deep Forest Green Gradient Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-forest-deep/95 via-forest-deep/85 to-forest-deep/75"
          />

          {/* Left Text */}
          <div className="relative z-10 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mint-soft mb-2">
              Metro Cebu Real Estate
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold leading-tight">
              Looking for a home or investment in Cebu?
            </h2>
            <p className="text-sm text-white/85 mt-2">
              Message Jana directly on Messenger or Email for verified listings, site viewings, and sample computations.
            </p>
          </div>

          {/* Right Buttons */}
          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={MESSENGER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-brand hover:bg-jade text-white font-semibold text-sm px-6 py-3.5 transition shadow-sm min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message on Messenger</span>
            </a>
            <button
              type="button"
              onClick={openEmailModal}
              className="inline-flex items-center gap-2 rounded-full bg-white text-charcoal hover:bg-pearl font-semibold text-sm px-6 py-3.5 transition min-h-[48px] cursor-pointer"
            >
              <Mail className="w-4 h-4 text-emerald-brand" />
              <span>Email Me</span>
            </button>
          </div>
        </div>

        {/* Bottom Footer Row */}
        <div className="mt-10 pt-6 border-t border-border-warm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-warm">
          <div>
            <p className="font-heading font-bold text-charcoal text-sm">
              Jana Tan
            </p>
            <p className="mt-0.5">
              Licensed Real Estate Salesperson • PRC License No. 018492
            </p>
            <p className="mt-0.5">
              Serving Cebu City, Mandaue City, Lapu-Lapu City &amp; Talisay City
            </p>
          </div>

          <div className="flex items-center gap-6 font-semibold text-charcoal">
            <Link href="#listings" className="hover:text-emerald-brand transition">
              Properties
            </Link>
            <a
              href={MESSENGER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-brand transition"
            >
              Messenger
            </a>
            <button
              type="button"
              onClick={openEmailModal}
              className="hover:text-emerald-brand transition cursor-pointer"
            >
              Email
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}