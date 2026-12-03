'use client';

import Link from 'next/link';
import { Mail, MessageCircle } from 'lucide-react';
import { useContactModal } from './ContactModalProvider';

export default function Navbar() {
  const { openEmailModal } = useContactModal();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-border-warm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-xl bg-forest-deep text-white font-heading font-extrabold text-sm flex items-center justify-center shadow-2xs group-hover:bg-emerald-brand transition-colors">
            JT
          </span>
          <span className="font-heading font-extrabold text-lg text-charcoal tracking-tight">
            Jana<span className="text-emerald-brand">.</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-warm">
          <Link href="/#listings" className="hover:text-emerald-brand transition-colors">
            Properties
          </Link>
          <Link href="/#about" className="hover:text-emerald-brand transition-colors">
            About Jana
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openEmailModal()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border-warm bg-pearl hover:border-emerald-brand/40 text-charcoal text-xs sm:text-sm font-bold transition-all cursor-pointer"
          >
            <Mail className="w-4 h-4 text-emerald-brand" />
            <span>Email Me</span>
          </button>

          <a
            href="https://m.me/janatanrealty"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-brand hover:bg-forest-deep text-white text-xs sm:text-sm font-bold shadow-2xs transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Message on Messenger</span>
            <span className="sm:hidden">Messenger</span>
          </a>
        </div>
      </div>
    </header>
  );
}