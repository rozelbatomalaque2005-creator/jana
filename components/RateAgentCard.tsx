'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2, Send, Star } from 'lucide-react';

interface RateAgentCardProps {
  defaultName?: string;
  defaultProperty?: string;
  defaultInteractionType?: 'Inquiry' | 'Closed Transaction';
  allowTypeSelection?: boolean;
  onSubmitted?: () => void;
}

export default function RateAgentCard({
  defaultName = '',
  defaultProperty = '',
  defaultInteractionType = 'Inquiry',
  allowTypeSelection = false,
  onSubmitted,
}: RateAgentCardProps) {
  const [buyerName, setBuyerName] = useState(defaultName);
  const [interactionType, setInteractionType] = useState<'Inquiry' | 'Closed Transaction'>(
    defaultInteractionType
  );
  const [rating, setRating] = useState(5);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/feedbacks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buyerName,
          propertyTitle: defaultProperty || null,
          interactionType,
          rating,
          comment,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit rating.');
      }

      setDone(true);
      // Broadcast event so ClientFeedbacksSection updates immediately without page reload
      window.dispatchEvent(new Event('feedback-added'));
      onSubmitted?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center space-y-1.5">
        <div className="inline-flex items-center gap-1.5 text-emerald-700 font-bold text-xs">
          <CheckCircle2 className="w-4 h-4" />
          <span>Thank you for rating Jana!</span>
        </div>
        <p className="text-xs text-slate-warm">
          Your {rating}-star review is now live in the Client Feedbacks section.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleRateSubmit}
      className="rounded-2xl bg-pearl border border-border-warm p-4 text-left space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-extrabold text-charcoal">Rate Your Experience with Jana</p>
          <p className="text-[11px] text-slate-warm">
            Your feedback appears in Jana&apos;s Client Feedbacks section.
          </p>
        </div>

        {/* Interactive 1–5 Star Selector */}
        <div className="flex items-center gap-1" role="radiogroup" aria-label="Star rating">
          {[1, 2, 3, 4, 5].map((star) => {
            const active = (hoveredStar ?? rating) >= star;
            return (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredStar(star)}
                onMouseLeave={() => setHoveredStar(null)}
                aria-label={`${star} star${star > 1 ? 's' : ''}`}
                className="p-0.5 transition-transform hover:scale-110 cursor-pointer"
              >
                <Star
                  className={`w-5 h-5 transition-colors ${
                    active ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {allowTypeSelection && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <input
            type="text"
            value={buyerName}
            onChange={(e) => setBuyerName(e.target.value)}
            placeholder="Your Name *"
            className="w-full rounded-xl border border-border-warm bg-white px-3 py-2 text-xs text-charcoal outline-none focus:border-emerald-brand"
          />
          <select
            value={interactionType}
            onChange={(e) =>
              setInteractionType(e.target.value as 'Inquiry' | 'Closed Transaction')
            }
            className="w-full rounded-xl border border-border-warm bg-white px-3 py-2 text-xs text-charcoal outline-none focus:border-emerald-brand"
          >
            <option value="Inquiry">Property Inquiry</option>
            <option value="Closed Transaction">Finished Transaction</option>
          </select>
        </div>
      )}

      <div className="flex gap-2">
        <input
          type="text"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="How was Jana's responsiveness and assistance?"
          className="flex-1 rounded-xl border border-border-warm bg-white px-3.5 py-2 text-xs text-charcoal placeholder:text-slate-warm/60 outline-none focus:border-emerald-brand"
        />
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-brand hover:bg-forest px-4 py-2 text-xs font-semibold text-white transition cursor-pointer disabled:opacity-60 shrink-0"
        >
          {submitting ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Send className="w-3.5 h-3.5" />
          )}
          <span>Post</span>
        </button>
      </div>

      {error && <p className="text-[11px] font-medium text-red-600">{error}</p>}
    </form>
  );
}