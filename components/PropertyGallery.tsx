'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function PropertyGallery({ images, title }: { images: string[]; title: string }) {
  const safeImages =
    images.length > 0
      ? images
      : ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85'];

  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      {/* Main Featured Photo */}
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-border-warm bg-zinc-100">
        <Image
          src={safeImages[activeIdx]}
          alt={`${title} - photo ${activeIdx + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
        />
      </div>

      {/* Horizontal Thumbnail Strip */}
      {safeImages.length > 1 && (
        <div className="grid grid-cols-5 gap-2.5">
          {safeImages.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative w-full aspect-[16/10] rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                idx === activeIdx
                  ? 'border-emerald-brand ring-2 ring-emerald-brand/20 opacity-100'
                  : 'border-border-warm opacity-75 hover:opacity-100'
              }`}
            >
              <Image
                src={img}
                alt={`${title} thumbnail ${idx + 1}`}
                fill
                sizes="(max-width: 1024px) 20vw, 12vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}