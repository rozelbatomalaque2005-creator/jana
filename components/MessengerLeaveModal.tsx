'use client';

import { ExternalLink, MessageCircle, X } from 'lucide-react';

interface MessengerLeaveModalProps {
  isOpen: boolean;
  onClose: () => void;
  messengerUrl: string;
  recipientName?: string;
}

export default function MessengerLeaveModal({
  isOpen,
  onClose,
  messengerUrl,
  recipientName = 'Eric Son',
}: MessengerLeaveModalProps) {
  if (!isOpen) return null;

  const handleConfirm = () => {
    window.open(messengerUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-border-warm space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-brand/10 text-emerald-brand">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-charcoal">
                Leave Website for Messenger?
              </h3>
              <p className="text-xs text-slate-warm">
                You are being redirected to an external site
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1 text-slate-warm hover:bg-pearl hover:text-charcoal transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-sm text-charcoal/85 leading-relaxed">
          Do you allow leaving this website to open Messenger and chat directly with{' '}
          <span className="font-semibold text-charcoal">{recipientName}</span>?
        </p>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-border-warm text-sm font-semibold text-charcoal hover:bg-pearl transition cursor-pointer"
          >
            Stay on Website
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-brand text-white text-sm font-semibold hover:opacity-95 transition cursor-pointer"
          >
            <span>Continue to Messenger</span>
            <ExternalLink className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}