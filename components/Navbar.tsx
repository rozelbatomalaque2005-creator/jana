'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Mail, Menu, MessageCircle, X } from 'lucide-react';
import { useContactModal } from './ContactModalProvider';

export default function Navbar() {
  const { openEmailModal, openMessengerModal } = useContactModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isElevated = scrolled || mobileOpen;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isElevated
          ? 'bg-pearl/85 backdrop-blur-md border-b border-emerald-brand/10 shadow-2xs'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Vibrant Wordmark Logo */}
        <Link
          href="/"
          className="group inline-flex items-baseline gap-0.5 focus:outline-none"
          aria-label="Jana Home"
        >
          <span className="font-heading text-2xl sm:text-[1.7rem] font-extrabold tracking-tight bg-gradient-to-r from-forest-deep via-emerald-brand to-teal-600 bg-clip-text text-transparent transition-opacity duration-300 group-hover:opacity-90">
            Jana
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block mb-0.5 transition-transform duration-300 group-hover:scale-125" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/#listings"
            className="text-sm font-bold text-slate-warm hover:text-forest-deep transition-colors"
          >
            Properties
          </Link>
          <Link
            href="/#about"
            className="text-sm font-bold text-slate-warm hover:text-forest-deep transition-colors"
          >
            About Jana
          </Link>
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => openEmailModal()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white text-charcoal border border-border-warm hover:border-emerald-brand/50 text-xs font-bold shadow-2xs transition-all duration-300 cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-emerald-brand" />
            <span>Email Me</span>
          </button>

          <button
            type="button"
            onClick={() => openMessengerModal()}
            className="btn-shimmer inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-brand to-teal-600 hover:from-forest-deep hover:to-emerald-brand text-white text-xs font-bold shadow-sm transition-all duration-300 cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Message on Messenger</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="md:hidden w-10 h-10 rounded-full bg-white/90 border border-border-warm flex items-center justify-center text-charcoal hover:border-emerald-brand transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-b border-border-warm px-4 pt-3 pb-5 space-y-3 shadow-lg">
          <Link
            href="/#listings"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-bold text-charcoal hover:text-emerald-brand"
          >
            Properties
          </Link>
          <Link
            href="/#about"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-bold text-charcoal hover:text-emerald-brand"
          >
            About Jana
          </Link>
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openEmailModal();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-pearl border border-border-warm text-charcoal text-xs font-bold cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-brand" />
              <span>Email Me</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openMessengerModal();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-emerald-brand to-teal-600 text-white text-xs font-bold cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Message on Messenger</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}