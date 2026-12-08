'use client';

import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, X } from 'lucide-react';

interface MessengerLeaveModalProps {
  isOpen: boolean;
  onClose: () => void;
  messengerUrl: string;
  recipientName?: string;
  propertyTitle?: string | null;
}

export default function MessengerLeaveModal({
  isOpen,
  onClose,
  messengerUrl,
  recipientName = 'Eric Son',
  propertyTitle,
}: MessengerLeaveModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const starterMessage = propertyTitle
    ? `Hi ${recipientName}, I'm interested in "${propertyTitle}". Could you share more details and viewing availability?`
    : `Hi ${recipientName}, I'd like to inquire about your available property listings.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(starterMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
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
                Direct chat with {recipientName} (@eric.son.999486)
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
          You are about to leave this website and open Messenger to chat with{' '}
          <span className="font-semibold text-charcoal">{recipientName}</span>. Copy the
          inquiry message below so you can paste it right into the chat:
        </p>

        <div className="rounded-xl bg-pearl/80 border border-border-warm p-3 space-y-2">
          <p className="text-xs text-charcoal/90 leading-relaxed">{starterMessage}</p>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-brand hover:underline cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied to clipboard' : 'Copy inquiry message'}</span>
          </button>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-border-warm text-sm font-semibold text-charcoal hover:bg-pearl transition cursor-pointer"
          >
            Stay Here
          </button>
          <a
            href={messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-brand text-white text-sm font-semibold hover:opacity-95 transition"
          >
            <span>Open Messenger</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}