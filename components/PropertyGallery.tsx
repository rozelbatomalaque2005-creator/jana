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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-9 relative aspect-[16/10] rounded-2xl overflow-hidden border border-border-warm bg-zinc-100">
        <Image
          src={safeImages[activeIdx]}
          alt={`${title} - photo ${activeIdx + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 75vw"
          className="object-cover"
        />
      </div>

      <div className="lg:col-span-3 flex lg:flex-col gap-3 overflow-x-auto">
        {safeImages.map((img, idx) => (
          <button
            key={`${img}-${idx}`}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`relative shrink-0 w-28 lg:w-full aspect-[16/10] rounded-xl overflow-hidden border-2 transition ${
              idx === activeIdx ? 'border-emerald-brand' : 'border-border-warm opacity-75 hover:opacity-100'
            }`}
          >
            <Image src={img} alt={`${title} thumbnail ${idx + 1}`} fill className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}