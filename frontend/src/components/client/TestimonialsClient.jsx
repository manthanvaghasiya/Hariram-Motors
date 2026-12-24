'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import SpotlightCard from '@/components/kinetic/SpotlightCard';

export default function TestimonialsClient({ testimonials }) {
  const [paused, setPaused] = useState(false);

  if (!testimonials || testimonials.length === 0) return null;

  const loopItems =
    testimonials.length < 6
      ? [...testimonials, ...testimonials, ...testimonials, ...testimonials]
      : [...testimonials, ...testimonials];

  return (
    <section className="py-24 md:py-32 bg-canvas overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-12 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-4 flex items-center gap-2.5">
            <span className="h-px w-6 bg-champagne" aria-hidden="true" />
            07 · Community Stories
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-ink">
            Happy{' '}
            <span className="font-editorial italic font-normal text-champagne-gradient">
              deliveries.
            </span>
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume customer gallery' : 'Pause customer gallery'}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-xs font-mono uppercase tracking-[0.12em] text-ink-muted hover:border-line-strong hover:text-ink cursor-pointer"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>
      </div>

      <div className="group/marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div
          data-paused={paused ? 'true' : 'false'}
          className="animate-atelier-marquee flex gap-5 w-max px-4"
          style={{ animationDuration: '60s' }}
        >
          {loopItems.map((t, index) => (
            <SpotlightCard
              key={`${t._id}-${index}`}
              maxTilt={5}
              className="w-[270px] sm:w-[310px] aspect-[3/4] shrink-0 rounded-2xl overflow-hidden border border-line bg-surface-subtle group"
            >
              {t.photo?.url ? (
                <Image
                  src={t.photo.url}
                  alt={t.customerName}
                  fill
                  sizes="310px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-mono text-xs text-ink-subtle">
                  Delivery Photo
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/92 via-black/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 z-10 text-[#f4f1ea]">
                <p className="mb-2.5 text-xs leading-relaxed text-[#f4f1ea]/85 line-clamp-3 md:opacity-0 md:translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  &ldquo;{t.review || t.description || 'Smooth, honest delivery experience.'}&rdquo;
                </p>
                <div className="flex items-center gap-2.5">
                  <span className="h-px w-5 bg-[#a78bfa]" />
                  <p className="text-sm font-semibold uppercase tracking-[0.06em] truncate">
                    {t.customerName}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
