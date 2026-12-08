'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';

interface PropertyGalleryProps {
  images: string[];
  title: string;
}

export default function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const total = images.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  }, [total]);

  // Auto-scroll the active thumbnail smoothly into view inside the single-row carousel
  useEffect(() => {
    const activeThumb = thumbRefs.current[activeIndex];
    if (activeThumb) {
      activeThumb.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeIndex]);

  // Keyboard arrow support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goPrev, goNext]);

  const scrollThumbStrip = (direction: 'left' | 'right') => {
    if (!thumbStripRef.current) return;
    const distance = direction === 'left' ? -260 : 260;
    thumbStripRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  if (total === 0) return null;

  return (
    <div className="space-y-3">
      {/* Main Photo Carousel Stage */}
      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-pearl border border-border-warm">
        <img
          src={images[activeIndex]}
          alt={`${title} — photo ${activeIndex + 1} of ${total}`}
          className="h-full w-full object-cover transition-all duration-300"
        />

        {/* Top-right Photo Counter & Expand Button */}
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <span className="rounded-full bg-charcoal/75 backdrop-blur-xs px-3 py-1 text-xs font-bold text-white shadow-xs">
            {activeIndex + 1} / {total}
          </span>
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label="View full screen photo"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-charcoal/75 backdrop-blur-xs text-white hover:bg-emerald-brand transition cursor-pointer"
          >
            <Expand className="h-4 w-4" />
          </button>
        </div>

        {/* Main Previous / Next Buttons */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-md border border-border-warm hover:bg-emerald-brand hover:text-white transition cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-md border border-border-warm hover:bg-emerald-brand hover:text-white transition cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Single-Row Horizontal Thumbnail Carousel */}
      {total > 1 && (
        <div className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollThumbStrip('left')}
            aria-label="Scroll thumbnails left"
            className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pearl border border-border-warm text-charcoal hover:bg-emerald-brand hover:text-white transition cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={thumbStripRef}
            className="flex flex-1 items-center gap-2.5 overflow-x-auto scroll-smooth py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {images.map((src, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`${src}-${idx}`}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select photo ${idx + 1}`}
                  className={`relative h-16 w-24 sm:h-18 sm:w-28 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                    isActive
                      ? 'border-emerald-brand ring-2 ring-emerald-brand/25 opacity-100 scale-[1.02]'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={src}
                    alt={`${title} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollThumbStrip('right')}
            aria-label="Scroll thumbnails right"
            className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pearl border border-border-warm text-charcoal hover:bg-emerald-brand hover:text-white transition cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Close fullscreen view"
            className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="relative flex max-h-[88vh] max-w-5xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[activeIndex]}
              alt={`${title} — full photo ${activeIndex + 1}`}
              className="max-h-[85vh] w-auto rounded-2xl object-contain"
            />

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-lg hover:bg-emerald-brand hover:text-white transition cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-lg hover:bg-emerald-brand hover:text-white transition cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-4 py-1 text-xs font-bold text-white">
              {activeIndex + 1} / {total}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}