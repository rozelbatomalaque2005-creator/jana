'use client';

import { useState } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { useContactModal } from './ContactModalProvider';
import CallConfirmModal from './CallConfirmModal';

export default function PropertyInquiryActions({ propertyTitle }: { propertyTitle: string }) {
  const { openEmailModal, openMessengerModal } = useContactModal();
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);

  return (
    <>
      <div className="space-y-3 pt-2">
        <div className="flex flex-col sm:flex-row gap-3">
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

        <button
          type="button"
          onClick={() => setIsCallModalOpen(true)}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-emerald-brand/10 hover:bg-emerald-brand border border-emerald-brand/30 hover:border-emerald-brand text-forest-deep hover:text-white text-sm font-bold transition-all duration-300 cursor-pointer"
        >
          <Phone className="w-4 h-4" />
          <span>Make a Call</span>
        </button>
      </div>

      <CallConfirmModal
        isOpen={isCallModalOpen}
        onClose={() => setIsCallModalOpen(false)}
        phoneNumber="09156570027"
        propertyTitle={propertyTitle}
      />
    </>
  );
}