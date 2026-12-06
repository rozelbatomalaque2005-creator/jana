'use client';

import Link from 'next/link';
import { Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { useContactModal } from './ContactModalProvider';

export default function Footer() {
  const { openEmailModal } = useContactModal();

  return (
    <footer className="bg-pearl border-t border-emerald-brand/15 text-charcoal">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-baseline gap-0.5">
              <span className="font-heading text-2xl sm:text-[1.7rem] font-extrabold tracking-tight bg-gradient-to-r from-forest-deep via-emerald-brand to-teal-600 bg-clip-text text-transparent">
                Jana
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block mb-0.5" />
            </Link>

            <p className="text-sm text-slate-warm leading-relaxed max-w-sm">
              Licensed Real Estate Salesperson assisting buyers, families, and investors with verified properties across Cebu and the Philippines.
            </p>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-brand/10 text-forest-deep text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-brand" />
              <span>PRC Accredited Real Estate Salesperson</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-charcoal">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-slate-warm">
              <li>
                <Link href="/#listings" className="hover:text-emerald-brand transition-colors">
                  Browse Properties
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-emerald-brand transition-colors">
                  Schedule a Site Viewing
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5 text-slate-warm">
                <MapPin className="w-3.5 h-3.5 text-emerald-brand shrink-0" />
                <span>Cebu City &amp; Nationwide, Philippines</span>
              </li>
            </ul>
          </div>

          {/* Direct Inquiries */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-charcoal">
              Direct Inquiries
            </h3>
            <p className="text-sm text-slate-warm leading-relaxed">
              Need sample computations, Pag-IBIG/bank financing estimates, or property brochures?
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://m.me/janatanrealty"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-brand hover:bg-forest-deep text-white text-xs font-bold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Messenger</span>
              </a>
              <button
                type="button"
                onClick={() => openEmailModal()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-emerald-brand/10 border border-border-warm text-charcoal text-xs font-bold transition-colors cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-brand" />
                <span>Send Email</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border-warm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-warm">
          <p>&copy; {new Date().getFullYear()} Jana Tan Real Estate Portfolio. All rights reserved.</p>
          <p className="font-semibold">PRC License No. 018492 &bull; Cebu, Philippines</p>
        </div>
      </div>
    </footer>
  );
}