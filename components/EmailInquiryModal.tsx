'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { Listing } from '@/types/listing';

const RECIPIENT_EMAIL = 'jana.tan@ceburealty.ph';

interface EmailInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  listings?: Listing[];
  preselectedProperty?: string | null;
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

  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && preselectedProperty) {
      setSelectedProperties([preselectedProperty]);
    }
  }, [isOpen, preselectedProperty]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const propertyLine =
      selectedProperties.length > 0
        ? `Property Selected: ${selectedProperties.join(', ')}`
        : '';

    const body = [
      `Hi Jana,`,
      ``,
      message.trim() || `I would like to inquire about available properties in Metro Cebu.`,
      ``,
      `---`,
      `Name: ${name.trim()}`,
      `Email / Phone: ${contact.trim()}`,
      propertyLine,
    ]
      .filter(Boolean)
      .join('\n');

    const subject = encodeURIComponent(
      selectedProperties.length > 0
        ? `Inquiry: ${selectedProperties[0]} — from ${name.trim()}`
        : `Property Inquiry from ${name.trim()}`
    );

    setSubmitted(true);

    window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${encodeURIComponent(
      body
    )}`;
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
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
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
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

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-3xl bg-white border border-border-warm shadow-2xl"
          >
            {/* Emerald Top Accent Header with Client Portrait Background */}
            <div className="relative overflow-hidden bg-gradient-to-r from-forest-deep via-emerald-brand to-jade px-6 py-6 text-white">
              {/* Client Portrait Background on Right */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-2 -bottom-2 w-44 h-48 sm:w-48 sm:h-52 opacity-30 select-none"
              >
                <Image
                  src="/client-portrait (1).png"
                  alt=""
                  fill
                  sizes="192px"
                  className="object-contain object-bottom"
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
                aria-label="Close modal"
                className="relative z-20 float-right w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative z-10 pr-10">
                <p className="text-xs font-bold uppercase tracking-widest text-mint-soft mb-1.5">
                  Jana Tan • Metro Cebu
                </p>

                <h2
                  id="email-modal-title"
                  className="font-heading text-2xl font-extrabold tracking-tight"
                >
                  Send an Email Inquiry
                </h2>
                <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-xs sm:max-w-sm">
                  Select a property below and leave your details for a quick response.
                </p>

                {/* Direct Email Copy Pill */}
                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-black/25 backdrop-blur-xs border border-white/15 px-3.5 py-1.5 text-xs">
                  <Mail className="w-3.5 h-3.5 text-mint-soft" />
                  <span className="font-medium text-white/95">{RECIPIENT_EMAIL}</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="ml-1 inline-flex items-center gap-1 rounded-full bg-white/15 hover:bg-white/25 px-2.5 py-0.5 font-semibold text-[11px] text-white transition cursor-pointer"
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
            <div className="p-6 sm:p-7">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-6 text-center"
                >
                  <div className="w-14 h-14 rounded-2xl bg-emerald-brand/12 text-emerald-brand flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <h3 className="font-heading text-xl font-extrabold text-charcoal">
                    Inquiry Ready to Send
                  </h3>
                  <p className="text-sm text-slate-warm mt-2 max-w-sm mx-auto">
                    Your email draft with <span className="font-semibold text-charcoal">{name}</span>&apos;s
                    details has been prepared for{' '}
                    <span className="font-semibold text-forest-deep">{RECIPIENT_EMAIL}</span>.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-border-warm hover:border-emerald-brand/40 bg-pearl px-5 py-2.5 text-xs sm:text-sm font-semibold text-charcoal transition cursor-pointer"
                    >
                      Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="rounded-full bg-emerald-brand hover:bg-forest px-6 py-2.5 text-xs sm:text-sm font-semibold text-white transition shadow-sm cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Swipeable Property Selector */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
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
                        className="flex gap-2.5 overflow-x-auto snap-x snap-mandatory pb-1.5 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                              className={`snap-start shrink-0 w-44 text-left rounded-2xl border p-2.5 transition cursor-pointer ${
                                isSelected
                                  ? 'bg-emerald-brand/8 border-emerald-brand ring-2 ring-emerald-brand/20'
                                  : 'bg-pearl/70 border-border-warm hover:border-emerald-brand/40 hover:bg-white'
                              }`}
                            >
                              <div className="relative h-20 w-full rounded-xl overflow-hidden bg-mint-soft/25 mb-2 flex items-center justify-center">
                                {coverImage ? (
                                  <Image
                                    src={coverImage}
                                    alt={property.title}
                                    fill
                                    sizes="176px"
                                    className="object-cover"
                                  />
                                ) : (
                                  <Building2 className="w-6 h-6 text-emerald-brand/50" />
                                )}

                                {isSelected && (
                                  <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-emerald-brand text-white flex items-center justify-center shadow-xs">
                                    <Check className="w-3 h-3" />
                                  </span>
                                )}
                              </div>

                              <p className="font-heading text-xs font-bold text-charcoal line-clamp-1">
                                {property.title}
                              </p>
                              <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-slate-warm line-clamp-1">
                                <MapPin className="w-3 h-3 text-emerald-brand shrink-0" />
                                <span>{property.city || 'Metro Cebu'}</span>
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-dashed border-border-warm bg-pearl/70 px-4 py-3 flex items-center gap-2.5 text-xs text-slate-warm">
                        <Building2 className="w-4 h-4 text-emerald-brand shrink-0" />
                        <span>No properties listed yet — tell Jana what you&apos;re looking for below.</span>
                      </div>
                    )}
                  </div>

                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-bold text-charcoal mb-1.5"
                    >
                      Your Name <span className="text-emerald-brand">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-warm absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Juan Dela Cruz"
                        className="w-full rounded-xl border border-border-warm bg-pearl/70 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-charcoal placeholder:text-slate-warm/60 outline-none focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/15 transition"
                      />
                    </div>
                  </div>

                  {/* Email or Phone Number */}
                  <div>
                    <label
                      htmlFor="inquiry-contact"
                      className="block text-xs font-bold text-charcoal mb-1.5"
                    >
                      Email or Phone Number <span className="text-emerald-brand">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-warm absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="inquiry-contact"
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="e.g., juan@email.com or +63 917 000 0000"
                        className="w-full rounded-xl border border-border-warm bg-pearl/70 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-charcoal placeholder:text-slate-warm/60 outline-none focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/15 transition"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-bold text-charcoal mb-1.5"
                    >
                      Message <span className="text-emerald-brand">*</span>
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-slate-warm absolute left-3.5 top-3 pointer-events-none" />
                      <textarea
                        id="inquiry-message"
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Preferred location (Cebu City, Mandaue, Talisay, Lapu-Lapu), budget, or viewing schedule..."
                        className="w-full rounded-xl border border-border-warm bg-pearl/70 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-charcoal placeholder:text-slate-warm/60 outline-none focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/15 transition resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-1 flex items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="rounded-full px-5 py-3 text-xs sm:text-sm font-semibold text-slate-warm hover:text-charcoal hover:bg-pearl transition cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-brand to-jade hover:from-forest hover:to-emerald-brand text-white font-semibold text-xs sm:text-sm px-7 py-3 transition shadow-md shadow-emerald-brand/20 cursor-pointer"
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