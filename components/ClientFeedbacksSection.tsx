'use client';

import { useCallback, useEffect, useState } from 'react';
import { Award, CheckCircle2, MessageSquarePlus, Quote, Star, X } from 'lucide-react';
import RateAgentCard from '@/components/RateAgentCard';

interface AgentFeedback {
  id: number;
  buyer_name: string;
  property_title: string | null;
  interaction_type: 'Inquiry' | 'Closed Transaction';
  rating: number;
  comment: string;
  created_at: string;
}

export default function ClientFeedbacksSection() {
  const [feedbacks, setFeedbacks] = useState<AgentFeedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRateModalOpen, setIsRateModalOpen] = useState(false);

  const loadFeedbacks = useCallback(async () => {
    try {
      const res = await fetch('/api/feedbacks');
      const data = await res.json();
      if (res.ok && Array.isArray(data.feedbacks)) {
        setFeedbacks(data.feedbacks);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeedbacks();
    window.addEventListener('feedback-added', loadFeedbacks);
    return () => window.removeEventListener('feedback-added', loadFeedbacks);
  }, [loadFeedbacks]);

  const averageRating =
    feedbacks.length > 0
      ? (feedbacks.reduce((sum, item) => sum + item.rating, 0) / feedbacks.length).toFixed(1)
      : '5.0';

  return (
    <section id="feedbacks" className="py-16 sm:py-20 bg-pearl border-t border-border-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-brand/10 text-forest-deep text-xs font-bold uppercase tracking-wider mb-3">
              <Award className="w-3.5 h-3.5 text-emerald-brand" />
              Verified Client Reviews
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-charcoal tracking-tight">
              Client Feedbacks &amp; Ratings
            </h2>
            <p className="text-sm text-slate-warm mt-1.5 max-w-xl">
              Real experiences from property buyers and investors assisted by Jana Tan across Cebu
              and Bohol.
            </p>
          </div>

          {/* Rating Summary + Post-Transaction Review Button */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2.5 rounded-2xl bg-white border border-border-warm px-4 py-2.5 shadow-2xs">
              <div className="flex items-center gap-0.5 text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
              </div>
              <span className="font-heading text-base font-extrabold text-charcoal">
                {averageRating}
              </span>
              <span className="text-xs text-slate-warm">
                ({feedbacks.length} {feedbacks.length === 1 ? 'review' : 'reviews'})
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsRateModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-brand hover:bg-forest text-white text-xs sm:text-sm font-semibold px-5 py-2.5 transition shadow-xs cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Rate Agent</span>
            </button>
          </div>
        </div>

        {/* Feedback Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-44 rounded-3xl bg-white border border-border-warm animate-pulse"
              />
            ))}
          </div>
        ) : feedbacks.length === 0 ? (
          <div className="rounded-3xl bg-white border border-border-warm p-10 text-center">
            <p className="font-heading text-base font-bold text-charcoal">
              No buyer feedbacks posted yet
            </p>
            <p className="text-xs text-slate-warm mt-1">
              Submit a property inquiry or click &ldquo;Rate Agent&rdquo; to share your experience.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {feedbacks.map((item) => (
              <article
                key={item.id}
                className="rounded-3xl bg-white border border-border-warm p-6 shadow-2xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-4 h-4 ${
                            idx < item.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        item.interaction_type === 'Closed Transaction'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-pearl text-slate-warm border border-border-warm'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-brand" />
                      {item.interaction_type}
                    </span>
                  </div>

                  <p className="text-sm text-charcoal leading-relaxed relative">
                    <Quote className="w-4 h-4 text-emerald-brand/25 inline mr-1 -mt-1" />
                    {item.comment}
                  </p>
                </div>

                <div className="pt-3 border-t border-border-warm/70 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-heading text-xs font-extrabold text-charcoal truncate">
                      {item.buyer_name}
                    </p>
                    {item.property_title && (
                      <p className="text-[11px] text-slate-warm truncate">{item.property_title}</p>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-warm shrink-0">
                    {new Date(item.created_at).toLocaleDateString('en-PH', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Standalone Post-Transaction Rating Modal */}
      {isRateModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-charcoal/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-md rounded-3xl bg-white border border-border-warm p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-extrabold text-charcoal">
                Submit Buyer Feedback
              </h3>
              <button
                type="button"
                onClick={() => setIsRateModalOpen(false)}
                aria-label="Close rating modal"
                className="w-8 h-8 rounded-full bg-pearl hover:bg-border-warm/40 flex items-center justify-center text-charcoal cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <RateAgentCard
              defaultInteractionType="Closed Transaction"
              allowTypeSelection
              onSubmitted={() => setTimeout(() => setIsRateModalOpen(false), 1200)}
            />
          </div>
        </div>
      )}
    </section>
  );
}