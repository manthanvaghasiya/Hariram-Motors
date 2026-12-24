'use client';

import { useState } from 'react';
import { Star, ArrowUpRight, Pause, Play } from 'lucide-react';

const REVIEWS_TOP = [
  {
    author_name: 'JASH KANTARIYA',
    rating: 5,
    text: 'Purchased a Honda City here — fully inspected, well-maintained, and delivered on time with spotless documentation.',
    when: '7 months ago',
  },
  {
    author_name: 'RWn. Laxman Prajapati',
    rating: 5,
    text: 'Best car deal service! They helped me pick the exact car for my budget. Truly recommend Hariram Motors.',
    when: '7 months ago',
  },
  {
    author_name: 'NIMESH JAYANI',
    rating: 5,
    text: 'Bought a pre-owned Creta from Hariram Motors — smooth, transparent, amazing experience.',
    when: '7 months ago',
  },
  {
    author_name: 'Afeel Sojitra',
    rating: 5,
    text: 'Condition was exactly as promised and the staff was helpful through every single step.',
    when: '7 months ago',
  },
  {
    author_name: 'Bharat Bhanushali',
    rating: 5,
    text: 'Very cooperative staff. Booked a well-maintained car in immaculate condition.',
    when: '8 months ago',
  },
];

const REVIEWS_BOTTOM = [
  {
    author_name: 'Aakib Dharar',
    rating: 5,
    text: 'Got the best deal at Hariram Motors. Owner is genuinely friendly and straightforward.',
    when: '1 year ago',
  },
  {
    author_name: 'Yogesh Sanghani',
    rating: 5,
    text: 'Reliable pre-owned dealer selling genuine vehicles with real commitment to fair pricing.',
    when: '3 years ago',
  },
  {
    author_name: 'Chiren Bhorniya',
    rating: 5,
    text: 'Awesome car and great after-sales response. Completely satisfied.',
    when: '5 years ago',
  },
  {
    author_name: 'Abhay Kothiya',
    rating: 4,
    text: 'Strong collection across budgets with honest market offers.',
    when: '3 years ago',
  },
  {
    author_name: 'Niraj Btc',
    rating: 5,
    text: 'Transparent negotiation and smooth handover with zero hidden charges.',
    when: '3 years ago',
  },
];

function ReviewCard({ review }) {
  return (
    <article className="w-[320px] sm:w-[390px] shrink-0 rounded-2xl border border-line bg-canvas p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:border-champagne/45 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(109,40,217,0.18)]">
      <div className="space-y-4">
        <div className="flex items-center gap-0.5 text-champagne" aria-label={`${review.rating} out of 5 stars`}>
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${i < review.rating ? 'fill-champagne' : 'opacity-20'}`}
            />
          ))}
        </div>
        <p className="text-sm sm:text-[15px] leading-relaxed text-ink">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-line">
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-champagne/30 bg-champagne-soft font-mono text-xs font-semibold text-champagne">
            {review.author_name.charAt(0)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-ink">{review.author_name}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
              {review.when}
            </p>
          </div>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-subtle">
          Google
        </span>
      </div>
    </article>
  );
}

export default function GoogleReviews() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="py-24 md:py-32 bg-surface-elevated border-y border-line overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne flex items-center gap-2.5">
            <span className="h-px w-6 bg-champagne" aria-hidden="true" />
            06 · Verified Reputation
          </p>
          <div className="flex items-baseline gap-5 flex-wrap">
            <span className="text-6xl sm:text-7xl md:text-8xl font-semibold tracking-[-0.045em] leading-none text-ink tabular-nums">
              4.3
            </span>
            <div>
              <div className="flex items-center gap-1 text-champagne mb-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < 4 ? 'fill-champagne' : 'fill-champagne/35'}`}
                  />
                ))}
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                Based on 60 Google Reviews
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume moving reviews' : 'Pause moving reviews'}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-xs font-mono uppercase tracking-[0.12em] text-ink-muted hover:border-line-strong hover:text-ink transition-colors cursor-pointer"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{paused ? 'Play' : 'Pause'}</span>
          </button>
          <a
            href="https://maps.app.goo.gl/MQEDgMYX1C7fbQdY6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-ink hover:border-champagne hover:text-champagne transition-colors"
          >
            Read on Google
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Dual Counter-Moving Infinite Wall with Smooth Edge Fades */}
      <div className="group/marquee space-y-5 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="overflow-hidden">
          <div
            data-paused={paused ? 'true' : 'false'}
            className="animate-atelier-marquee flex gap-5 w-max px-2.5"
            style={{ animationDuration: '52s' }}
          >
            {[...REVIEWS_TOP, ...REVIEWS_TOP].map((r, i) => (
              <ReviewCard key={`top-${i}`} review={r} />
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            data-paused={paused ? 'true' : 'false'}
            className="animate-atelier-marquee flex gap-5 w-max px-2.5"
            style={{ animationDuration: '58s', animationDirection: 'reverse' }}
          >
            {[...REVIEWS_BOTTOM, ...REVIEWS_BOTTOM].map((r, i) => (
              <ReviewCard key={`bot-${i}`} review={r} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
