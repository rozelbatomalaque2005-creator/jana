'use client';

import { useState } from 'react';
import { Phone, PhoneCall, Copy, Check, X } from 'lucide-react';

interface CallConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  phoneNumber?: string;
  propertyTitle?: string;
}

export default function CallConfirmModal({
  isOpen,
  onClose,
  phoneNumber = '09156570027',
  propertyTitle,
}: CallConfirmModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const formattedNumber = '0915 657 0027';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(phoneNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked on older browsers
    }
  };

  const handleContinue = async () => {
    try {
      await navigator.clipboard.writeText(phoneNumber);
    } catch {
      // Ignore if clipboard permission is unavailable
    }

    // Opens the device's phone dialer with the number pre-filled
    window.location.href = `tel:${phoneNumber}`;
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-border-warm space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-charcoal/60 hover:bg-pearl hover:text-charcoal transition cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-brand/10 text-emerald-brand">
            <PhoneCall className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-charcoal">Call Property Specialist</h3>
            <p className="text-xs text-charcoal/70">
              You are about to open your phone dialer
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-pearl border border-border-warm p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-charcoal/60">Mobile Number</p>
              <p className="text-lg font-bold tracking-wide text-charcoal">
                {formattedNumber}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-warm bg-white px-3 py-1.5 text-xs font-semibold text-charcoal hover:border-emerald-brand hover:text-emerald-brand transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-brand" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          {propertyTitle && (
            <p className="text-xs text-charcoal/70 pt-1 border-t border-border-warm/70">
              Inquiring about: <span className="font-semibold text-charcoal">{propertyTitle}</span>
            </p>
          )}
        </div>

        <p className="text-xs text-charcoal/70 leading-relaxed">
          Clicking <span className="font-semibold text-charcoal">Continue</span> will open your phone app and automatically enter <span className="font-semibold text-charcoal">{phoneNumber}</span> so you can place the call right away.
        </p>

        <div className="flex items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-border-warm px-5 py-2.5 text-sm font-semibold text-charcoal hover:bg-pearl transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-brand/90 transition cursor-pointer"
          >
            <Phone className="h-4 w-4" />
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}