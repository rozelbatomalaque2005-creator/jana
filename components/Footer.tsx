'use client';

import Link from 'next/link';
import { Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { useContactModal } from './ContactModalProvider';

export default function Footer() {
  const { openEmailModal } = useContactModal();

  return (
    <footer className="bg-pearl border-t border-border-warm mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-forest-deep text-white font-heading font-extrabold text-sm flex items-center justify-center">
                JT
              </span>
              <span className="font-heading font-extrabold text-lg text-charcoal tracking-tight">
                Jana Tan<span className="text-emerald-brand">.</span>
              </span>
            </div>
            <p className="text-sm text-slate-warm leading-relaxed">
              Licensed Real Estate Salesperson assisting buyers, families, and investors with verified properties across Cebu and the Philippines.
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-deep bg-emerald-brand/10 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-brand" />
              <span>PRC Accredited Real Estate Salesperson</span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-charcoal">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-slate-warm font-medium">
              <li>
                <Link href="/#listings" className="hover:text-emerald-brand transition-colors">
                  Browse Properties
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openEmailModal()}
                  className="hover:text-emerald-brand transition-colors cursor-pointer"
                >
                  Schedule a Site Viewing
                </button>
              </li>
              <li>
                <span className="inline-flex items-center gap-1.5 text-slate-warm">
                  <MapPin className="w-4 h-4 text-emerald-brand" />
                  Cebu City &amp; Nationwide, Philippines
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-charcoal">
              Direct Inquiries
            </h3>
            <p className="text-sm text-slate-warm">
              Need sample computations, Pag-IBIG/bank financing estimates, or property brochures?
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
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
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-border-warm hover:border-emerald-brand/40 text-charcoal text-xs font-bold transition-colors cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-brand" />
                <span>Send Email</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border-warm flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-warm">
          <p>&copy; {new Date().getFullYear()} Jana Tan Real Estate Portfolio. All rights reserved.</p>
          <p>PRC License No. 018492 &bull; Cebu, Philippines</p>
        </div>
      </div>
    </footer>
  );
}