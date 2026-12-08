'use client';

import { Mail, MessageCircle } from 'lucide-react';
import { useContactModal } from './ContactModalProvider';

export default function PropertyInquiryActions({ propertyTitle }: { propertyTitle: string }) {
  const { openEmailModal, openMessengerModal } = useContactModal();

  return (
    <div className="flex flex-col sm:flex-row gap-3 pt-2">
      <button
        type="button"
        onClick={() => openEmailModal(propertyTitle)}
        className="btn-shimmer flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-forest-deep to-emerald-brand hover:from-emerald-brand hover:to-teal-600 text-white text-sm font-bold shadow-sm transition-all duration-300 cursor-pointer"
      >
        <Mail className="w-4 h-4" />
        <span>Email Inquiry</span>
      </button>

      <button
        type="button"
        onClick={() => openMessengerModal(propertyTitle)}
        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-pearl hover:bg-emerald-brand/10 border border-border-warm hover:border-emerald-brand/40 text-charcoal text-sm font-bold transition-all duration-300 cursor-pointer"
      >
        <MessageCircle className="w-4 h-4 text-emerald-brand" />
        <span>Messenger</span>
      </button>
    </div>
  );
}