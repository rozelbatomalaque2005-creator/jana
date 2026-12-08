'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Building2,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  RefreshCw,
  Send,
  User,
  WifiOff,
  X,
} from 'lucide-react';
import { Listing } from '@/types/listing';
import RateAgentCard from '@/components/RateAgentCard';

const RECIPIENT_EMAIL = 'janaabe198028@gmail.com';

interface EmailInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  listings?: Listing[];
  preselectedProperty?: string | null;
}

interface FieldErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export default function EmailInquiryModal({
  isOpen,
  onClose,
  listings = [],
  preselectedProperty = null,
}: EmailInquiryModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [selectedProperties, setSelectedProperties] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Network & validation states
  const [isSending, setIsSending] = useState(false);
  const [isSlowNetwork, setIsSlowNetwork] = useState(false);
  const [networkPopup, setNetworkPopup] = useState<{
    type: 'offline' | 'timeout' | 'server';
    title: string;
    description: string;
  } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const carouselRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (isOpen && preselectedProperty) {
      setSelectedProperties([preselectedProperty]);
    }
  }, [isOpen, preselectedProperty]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSending) onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, isSending, onClose]);

  const toggleProperty = (title: string) => {
    setSelectedProperties((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const distance = direction === 'left' ? -240 : 240;
    carouselRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RECIPIENT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const validateForm = (): boolean => {
    const errors: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digitsOnly = trimmedContact.replace(/[\s\-()+]/g, '');
    const isPhone = /^\d{10,13}$/.test(digitsOnly);

    if (!trimmedContact) {
      errors.contact = 'Please provide an email address or mobile number.';
    } else if (!emailRegex.test(trimmedContact) && !isPhone) {
      errors.contact = 'Enter a valid email (e.g., juan@email.com) or 11-digit mobile number.';
    }

    if (trimmedMessage.length < 10) {
      errors.message = 'Please write a short message (at least 10 characters).';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const sendInquiryRequest = async () => {
    setNetworkPopup(null);

    if (!validateForm()) return;

    // Immediate offline check before making network call
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setNetworkPopup({
        type: 'offline',
        title: 'No Internet Connection',
        description:
          'You appear to be offline. Please check your Wi-Fi or mobile data and try again—your details are still saved.',
      });
      return;
    }

    setIsSending(true);
    setIsSlowNetwork(false);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    // Warn user if connection takes longer than 6 seconds
    const slowTimer = setTimeout(() => {
      setIsSlowNetwork(true);
    }, 6000);

    // Abort request if connection hangs past 15 seconds
    const timeoutTimer = setTimeout(() => {
      controller.abort();
    }, 15000);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          properties: selectedProperties,
          message: message.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Server error while sending inquiry.');
      }

      setSubmitted(true);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setNetworkPopup({
          type: 'timeout',
          title: 'Weak or Timed-Out Connection',
          description:
            'Your internet connection took too long to respond. Your message was not lost—tap Retry to send it again.',
        });
      } else if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setNetworkPopup({
          type: 'offline',
          title: 'Connection Lost',
          description:
            'Your internet disconnected while sending. Reconnect and tap Retry to send your inquiry.',
        });
      } else {
        setNetworkPopup({
          type: 'server',
          title: 'Unable to Send Inquiry',
          description:
            err instanceof Error
              ? err.message
              : 'A network interruption occurred. Please check your signal and try again.',
        });
      }
    } finally {
      clearTimeout(slowTimer);
      clearTimeout(timeoutTimer);
      abortControllerRef.current = null;
      setIsSending(false);
      setIsSlowNetwork(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendInquiryRequest();
  };

  const handleCancelSending = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setIsSending(false);
    setIsSlowNetwork(false);
  };

  const handleResetAndClose = () => {
    if (isSending) return;
    setSubmitted(false);
    setNetworkPopup(null);
    setFieldErrors({});
    setName('');
    setContact('');
    setMessage('');
    setSelectedProperties([]);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="email-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleResetAndClose}
            className="fixed inset-0 bg-charcoal/55 backdrop-blur-xs"
          />

          {/* Modal Card (Expands horizontally when submitted so no scrolling is needed) */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 w-full ${
              submitted ? 'max-w-3xl' : 'max-w-2xl'
            } max-h-[94vh] overflow-y-auto rounded-3xl bg-white border border-border-warm shadow-2xl transition-all duration-300`}
          >
            {/* Sending Status Pop-Up Overlay (Includes Slow-Connection Feedback) */}
            <AnimatePresence>
              {isSending && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-0 z-40 flex items-center justify-center bg-charcoal/45 backdrop-blur-xs p-4"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: 8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-xs rounded-2xl bg-white border border-border-warm shadow-xl px-6 py-6 text-center"
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3.5 ${
                        isSlowNetwork
                          ? 'bg-amber-500/15 text-amber-600'
                          : 'bg-emerald-brand/12 text-emerald-brand'
                      }`}
                    >
                      <Loader2 className="w-6 h-6 animate-spin" />
                    </div>
                    <h3 className="font-heading text-base font-extrabold text-charcoal">
                      {isSlowNetwork ? 'Slow Internet Connection...' : 'Sending Your Inquiry...'}
                    </h3>
                    <p className="text-xs text-slate-warm mt-1.5 leading-relaxed">
                      {isSlowNetwork
                        ? 'Your signal is taking a bit longer than usual. Still attempting to deliver your inquiry to Jana...'
                        : 'Please wait a moment while we notify Jana about your property inquiry.'}
                    </p>

                    {isSlowNetwork && (
                      <button
                        type="button"
                        onClick={handleCancelSending}
                        className="mt-4 rounded-full border border-border-warm bg-pearl hover:bg-white px-4 py-1.5 text-xs font-semibold text-charcoal transition cursor-pointer"
                      >
                        Cancel Request
                      </button>
                    )}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bad Connection / Timeout Error Pop-Up Overlay */}
            <AnimatePresence>
              {networkPopup && !isSending && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-0 z-40 flex items-center justify-center bg-charcoal/45 backdrop-blur-xs p-4"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: 8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-sm rounded-2xl bg-white border border-border-warm shadow-xl px-6 py-6 text-center"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-red-500/12 text-red-600 flex items-center justify-center mx-auto mb-3.5">
                      {networkPopup.type === 'offline' ? (
                        <WifiOff className="w-6 h-6" />
                      ) : (
                        <AlertCircle className="w-6 h-6" />
                      )}
                    </div>
                    <h3 className="font-heading text-base font-extrabold text-charcoal">
                      {networkPopup.title}
                    </h3>
                    <p className="text-xs text-slate-warm mt-1.5 leading-relaxed">
                      {networkPopup.description}
                    </p>

                    <div className="mt-5 flex items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setNetworkPopup(null)}
                        className="rounded-full border border-border-warm bg-pearl hover:bg-white px-4 py-2 text-xs font-semibold text-charcoal transition cursor-pointer"
                      >
                        Back to Form
                      </button>
                      <button
                        type="button"
                        onClick={sendInquiryRequest}
                        className="inline-flex items-center gap-1.5 rounded-full bg-emerald-brand hover:bg-forest px-5 py-2 text-xs font-semibold text-white transition shadow-xs cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Retry Now</span>
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Emerald Top Accent Header (Compact on Confirmation to save vertical space) */}
            <div
              className={`relative overflow-hidden bg-gradient-to-r from-forest-deep via-emerald-brand to-jade px-6 ${
                submitted ? 'py-3.5' : 'py-4 sm:py-5'
              } text-white`}
            >
              {/* Client Portrait Background on Right */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-14 sm:right-16 top-1 w-40 h-44 sm:w-44 sm:h-48 opacity-35 select-none"
              >
                <Image
                  src="/client-portrait (1).png"
                  alt=""
                  fill
                  sizes="176px"
                  className="object-contain object-top"
                />
              </div>

              {/* Subtle Gradient Readability Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-forest-deep/90 via-emerald-brand/70 to-transparent"
              />

              <button
                type="button"
                onClick={handleResetAndClose}
                disabled={isSending}
                aria-label="Close modal"
                className="relative z-20 float-right w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative z-10 pr-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-mint-soft">
                    Jana Tan • Metro Cebu
                  </p>

                  <h2
                    id="email-modal-title"
                    className="font-heading text-lg sm:text-xl font-extrabold tracking-tight"
                  >
                    {submitted ? 'Inquiry Confirmation & Feedback' : 'Send an Email Inquiry'}
                  </h2>
                  {!submitted && (
                    <p className="text-xs sm:text-sm text-white/90 mt-0.5 max-w-md">
                      Select a property below and leave your details for a quick response.
                    </p>
                  )}
                </div>

                {/* Direct Email Copy Pill */}
                <div className="inline-flex items-center gap-2 rounded-full bg-black/25 backdrop-blur-xs border border-white/15 px-3 py-1 text-xs shrink-0 self-start sm:self-auto">
                  <Mail className="w-3.5 h-3.5 text-mint-soft" />
                  <span className="font-medium text-white/95">{RECIPIENT_EMAIL}</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="ml-1 inline-flex items-center gap-1 rounded-full bg-white/15 hover:bg-white/25 px-2 py-0.5 font-semibold text-[11px] text-white transition cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-mint-soft" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4"
                >
                  {/* Side-by-Side 2-Column Layout: Left = Lead Confirmation, Right = Follow-Up + Rate Agent */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                    {/* Left Column: Confirmation Status */}
                    <div className="md:col-span-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 p-5 flex flex-col justify-center items-center text-center space-y-2.5">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-emerald-200 text-emerald-600 flex items-center justify-center shadow-2xs">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>

                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100/90 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                        Lead Confirmed
                      </span>

                      <h3 className="font-heading text-lg sm:text-xl font-extrabold text-charcoal leading-tight">
                        Inquiry Sent Successfully!
                      </h3>

                      <p className="text-xs text-slate-warm leading-relaxed">
                        Thank you, <strong className="font-bold text-charcoal">{name}</strong>. Jana
                        has received your inquiry
                        {selectedProperties.length > 0 ? (
                          <>
                            {' '}
                            regarding{' '}
                            <strong className="font-semibold text-charcoal">
                              {selectedProperties.join(', ')}
                            </strong>
                          </>
                        ) : null}
                        .
                      </p>
                    </div>

                    {/* Right Column: Follow-Up Channels + Rate Agent Add-On */}
                    <div className="md:col-span-7 flex flex-col justify-between gap-3">
                      {/* Compact Follow-Up Channels Card */}
                      <div className="rounded-2xl bg-pearl border border-emerald-brand/15 p-3.5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-forest-deep">
                            How Jana Will Reach Out
                          </p>
                          <span className="text-[11px] text-slate-warm">Via your contact info</span>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div className="flex items-center justify-center gap-1.5 rounded-xl bg-white border border-border-warm py-2 px-2">
                            <Mail className="w-3.5 h-3.5 text-emerald-brand shrink-0" />
                            <span className="text-[11px] font-bold text-charcoal">Email</span>
                          </div>
                          <div className="flex items-center justify-center gap-1.5 rounded-xl bg-white border border-border-warm py-2 px-2">
                            <Phone className="w-3.5 h-3.5 text-emerald-brand shrink-0" />
                            <span className="text-[11px] font-bold text-charcoal">Phone Call</span>
                          </div>
                          <div className="flex items-center justify-center gap-1.5 rounded-xl bg-white border border-border-warm py-2 px-2">
                            <MessageCircle className="w-3.5 h-3.5 text-emerald-brand shrink-0" />
                            <span className="text-[11px] font-bold text-charcoal">Messenger</span>
                          </div>
                        </div>
                      </div>

                      {/* Rate Agent Add-On */}
                      <RateAgentCard
                        defaultName={name}
                        defaultProperty={selectedProperties[0] || ''}
                        defaultInteractionType="Inquiry"
                      />
                    </div>
                  </div>

                  {/* Bottom Action Bar */}
                  <div className="pt-1 border-t border-border-warm/60 flex items-center justify-between gap-3">
                    <p className="text-[11px] text-slate-warm">
                      Ratings are published live in the Client Feedbacks section.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="rounded-full bg-emerald-brand hover:bg-forest px-7 py-2 text-xs sm:text-sm font-semibold text-white transition shadow-sm cursor-pointer shrink-0"
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                  {/* Swipeable Property Selector */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="block text-xs font-bold uppercase tracking-wider text-slate-warm">
                        Select Property {listings.length > 0 ? `(${listings.length})` : ''}
                      </span>

                      {listings.length > 1 && (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => scrollCarousel('left')}
                            aria-label="Scroll properties left"
                            className="w-6 h-6 rounded-full border border-border-warm bg-pearl hover:bg-white text-charcoal flex items-center justify-center transition cursor-pointer"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => scrollCarousel('right')}
                            aria-label="Scroll properties right"
                            className="w-6 h-6 rounded-full border border-border-warm bg-pearl hover:bg-white text-charcoal flex items-center justify-center transition cursor-pointer"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {listings.length > 0 ? (
                      <div
                        ref={carouselRef}
                        className="flex gap-2.5 overflow-x-auto snap-x snap-mandatory pb-1 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                      >
                        {listings.map((property) => {
                          const isSelected = selectedProperties.includes(property.title);
                          const coverImage =
                            property.images && property.images.length > 0
                              ? property.images[0]
                              : null;

                          return (
                            <button
                              key={property.id}
                              type="button"
                              onClick={() => toggleProperty(property.title)}
                              className={`snap-start shrink-0 w-60 text-left rounded-2xl border p-2 flex items-center gap-2.5 transition cursor-pointer ${
                                isSelected
                                  ? 'bg-emerald-brand/8 border-emerald-brand ring-2 ring-emerald-brand/20'
                                  : 'bg-pearl/70 border-border-warm hover:border-emerald-brand/40 hover:bg-white'
                              }`}
                            >
                              <div className="relative h-12 w-14 shrink-0 rounded-xl overflow-hidden bg-mint-soft/25 flex items-center justify-center">
                                {coverImage ? (
                                  <Image
                                    src={coverImage}
                                    alt={property.title}
                                    fill
                                    sizes="56px"
                                    className="object-cover"
                                  />
                                ) : (
                                  <Building2 className="w-5 h-5 text-emerald-brand/50" />
                                )}
                              </div>

                              <div className="min-w-0 flex-1">
                                <p className="font-heading text-xs font-bold text-charcoal line-clamp-1">
                                  {property.title}
                                </p>
                                <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-slate-warm line-clamp-1">
                                  <MapPin className="w-3 h-3 text-emerald-brand shrink-0" />
                                  <span>{property.city || 'Metro Cebu'}</span>
                                </p>
                              </div>

                              {isSelected && (
                                <span className="w-5 h-5 shrink-0 rounded-full bg-emerald-brand text-white flex items-center justify-center shadow-xs">
                                  <Check className="w-3 h-3" />
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-dashed border-border-warm bg-pearl/70 px-4 py-2.5 flex items-center gap-2.5 text-xs text-slate-warm">
                        <Building2 className="w-4 h-4 text-emerald-brand shrink-0" />
                        <span>
                          No properties listed yet — tell Jana what you&apos;re looking for below.
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Side-by-Side Name & Email/Phone Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-bold text-charcoal mb-1"
                      >
                        Your Name <span className="text-emerald-brand">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-warm absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="inquiry-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: undefined });
                          }}
                          placeholder="e.g., Juan Dela Cruz"
                          className={`w-full rounded-xl border bg-pearl/70 focus:bg-white pl-10 pr-4 py-2 text-sm text-charcoal placeholder:text-slate-warm/60 outline-none transition ${
                            fieldErrors.name
                              ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/15'
                              : 'border-border-warm focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/15'
                          }`}
                        />
                      </div>
                      {fieldErrors.name && (
                        <p className="mt-1 text-[11px] font-medium text-red-600">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-contact"
                        className="block text-xs font-bold text-charcoal mb-1"
                      >
                        Email or Phone Number <span className="text-emerald-brand">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-warm absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="inquiry-contact"
                          type="text"
                          value={contact}
                          onChange={(e) => {
                            setContact(e.target.value);
                            if (fieldErrors.contact)
                              setFieldErrors({ ...fieldErrors, contact: undefined });
                          }}
                          placeholder="e.g., juan@email.com or +63 917 000 0000"
                          className={`w-full rounded-xl border bg-pearl/70 focus:bg-white pl-10 pr-4 py-2 text-sm text-charcoal placeholder:text-slate-warm/60 outline-none transition ${
                            fieldErrors.contact
                              ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/15'
                              : 'border-border-warm focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/15'
                          }`}
                        />
                      </div>
                      {fieldErrors.contact && (
                        <p className="mt-1 text-[11px] font-medium text-red-600">
                          {fieldErrors.contact}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-bold text-charcoal mb-1"
                    >
                      Message <span className="text-emerald-brand">*</span>
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-slate-warm absolute left-3.5 top-2.5 pointer-events-none" />
                      <textarea
                        id="inquiry-message"
                        rows={2}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (fieldErrors.message)
                            setFieldErrors({ ...fieldErrors, message: undefined });
                        }}
                        placeholder="Preferred location (Cebu City, Mandaue, Talisay, Lapu-Lapu), budget, or viewing schedule..."
                        className={`w-full rounded-xl border bg-pearl/70 focus:bg-white pl-10 pr-4 py-2 text-sm text-charcoal placeholder:text-slate-warm/60 outline-none transition resize-none ${
                          fieldErrors.message
                            ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/15'
                            : 'border-border-warm focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/15'
                        }`}
                      />
                    </div>
                    {fieldErrors.message && (
                      <p className="mt-1 text-[11px] font-medium text-red-600">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-1 flex items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      disabled={isSending}
                      className="rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-warm hover:text-charcoal hover:bg-pearl transition cursor-pointer disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSending}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-brand to-jade hover:from-forest hover:to-emerald-brand text-white font-semibold text-xs sm:text-sm px-7 py-2.5 transition shadow-md shadow-emerald-brand/20 cursor-pointer disabled:opacity-70"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Email</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}