'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Mail, MessageCircle } from 'lucide-react';
import { useContactModal } from './ContactModalProvider';

const MESSENGER_URL = 'https://m.me/janatancebu';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { openEmailModal } = useContactModal();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-border-warm shadow-2xs'
          : 'bg-transparent border-b border-transparent shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-brand to-forest-deep text-white font-heading font-extrabold text-sm flex items-center justify-center shadow-sm">
            JT
          </div>
          <span className="font-heading font-extrabold text-charcoal text-lg tracking-tight">
            Jana<span className="text-emerald-brand">.</span>
          </span>
        </Link>

        {/* Direct Contact Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openEmailModal}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border-warm bg-white/90 hover:bg-white text-charcoal text-xs sm:text-sm font-semibold px-4 py-2.5 transition min-h-[42px] cursor-pointer"
          >
            <Mail className="w-4 h-4 text-emerald-brand" />
            <span>Email Me</span>
          </button>
          <a
            href={MESSENGER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-brand hover:bg-forest text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 transition shadow-sm min-h-[42px]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Message on Messenger</span>
          </a>
        </div>
      </div>
    </header>
  );
}