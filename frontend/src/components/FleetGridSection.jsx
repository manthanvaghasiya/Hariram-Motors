'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { formatPrice, formatKms, extractImageUrl, getOptimizedImage } from '@/lib/utils';
import { EASE_ATELIER } from '@/lib/animations';

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'SUV', label: 'SUV' },
  { id: 'Sedan', label: 'Sedan' },
  { id: 'Hatchback', label: 'Hatchback' },
  { id: 'MUV', label: 'MUV' },
  { id: 'Automatic', label: 'Automatic' },
  { id: 'CNG', label: 'CNG' },
];

export default function FleetGridSection({ cars = [] }) {
  const [activeTab, setActiveTab] = useState('all');

  const filteredCars = useMemo(() => {
    if (activeTab === 'all') return cars.slice(0, 8);
    if (activeTab === 'Automatic') {
      return cars
        .filter((c) => /auto|cvt|amt|dct/i.test(c.transmission || ''))
        .slice(0, 8);
    }
    if (activeTab === 'CNG') {
      return cars.filter((c) => /cng/i.test(c.fuelType || '')).slice(0, 8);
    }
    return cars
      .filter((c) => (c.bodyType || '').toLowerCase() === activeTab.toLowerCase())
      .slice(0, 8);
  }, [cars, activeTab]);

  // Only show tabs that actually have matches (keep 'all' always)
  const visibleTabs = useMemo(() => {
    return FILTER_TABS.filter((tab) => {
      if (tab.id === 'all') return true;
      if (tab.id === 'Automatic') {
        return cars.some((c) => /auto|cvt|amt|dct/i.test(c.transmission || ''));
      }
      if (tab.id === 'CNG') {
        return cars.some((c) => /cng/i.test(c.fuelType || ''));
      }
      return cars.some((c) => (c.bodyType || '').toLowerCase() === tab.id.toLowerCase());
    });
  }, [cars]);

  return (
    <section
      id="fleet"
      className="py-20 md:py-28 bg-canvas border-t border-line"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Reel 2 Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-3 flex items-center gap-2.5">
              <span className="h-px w-6 bg-champagne" aria-hidden="true" />
              01 · Curated Stock · Surat
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.02] text-ink">
              Our{' '}
              <span className="font-editorial italic font-normal text-champagne-gradient">
                fleet.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-ink-muted max-w-sm">
            Every vehicle passes a 100-point mechanical &amp; legal check. Tap any category below to filter instantaneously.
          </p>
        </div>

        {/* Category Filter Pills (with animated layoutId active pill) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 hide-scrollbar">
          {visibleTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={isActive}
                className={`relative h-10 px-5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  isActive
                    ? 'text-champagne-ink font-semibold'
                    : 'text-ink-muted border border-line bg-surface-elevated hover:border-champagne/45 hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="fleet-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-champagne shadow-[0_8px_20px_-6px_rgba(109,40,217,0.5)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}

          <span className="ml-auto hidden lg:inline-flex items-center rounded-full border border-line bg-surface-elevated px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle tabular-nums shrink-0">
            Showing {filteredCars.length} of {cars.length}
          </span>
          <Link
            href="/catalog"
            className="ml-auto lg:ml-2 hidden sm:inline-flex items-center gap-1.5 h-10 px-4 text-xs font-mono uppercase tracking-[0.14em] text-champagne hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Full Catalog
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Reel 2 Watermark-Year Studio Card Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCars.map((car, i) => {
              const year = car.registerYear || car.year || '';
              const rawImg = car.images?.[0] ? extractImageUrl(car.images[0]) : '/IMG_7914.JPEG';
              const imgUrl = rawImg.startsWith('/') ? rawImg : getOptimizedImage(rawImg, 640, 78);
              const href = car.isDemo ? '/catalog' : `/catalog/${car.slug}`;

              return (
                <motion.div
                  layout
                  key={`${activeTab}-${car._id}`}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(i * 0.045, 0.28),
                    ease: EASE_ATELIER,
                  }}
                >
                  <Link
                    href={href}
                    data-cursor="VIEW"
                    className="group relative flex flex-col justify-between h-full rounded-[1.75rem] bg-surface-elevated border border-line hover:border-champagne/55 p-5 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-18px_rgba(109,40,217,0.22)]"
                  >
                    {/* OVERSIZED WATERMARK YEAR — unclipped top-right header layer */}
                    {year && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute top-3 right-4 font-extrabold tracking-[-0.06em] leading-none text-[2.85rem] text-ink/[0.065] dark:text-ink/[0.09] tabular-nums transition-all duration-500 group-hover:text-champagne/18 group-hover:scale-105"
                      >
                        {year}
                      </span>
                    )}

                    {/* Top Model Label */}
                    <div className="relative z-10 flex items-start justify-between gap-2 mb-4 pr-16">
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle truncate">
                          {car.make}
                        </p>
                        <h3 className="text-[17px] font-bold tracking-[-0.02em] text-ink truncate group-hover:text-champagne transition-colors">
                          {car.model}
                        </h3>
                      </div>
                    </div>

                    {/* Crisp Rounded Vehicle Photo */}
                    <div className="relative z-10 aspect-[16/10] w-full rounded-2xl overflow-hidden bg-surface-subtle shadow-[0_12px_28px_-12px_rgba(18,14,28,0.25)]">
                      <Image
                        src={imgUrl}
                        alt={`${car.make} ${car.model} ${year}`}
                        fill
                        unoptimized={!imgUrl.startsWith('/')}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-[50%_88%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                      />
                      <span className="absolute top-2.5 left-2.5 font-mono text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-md text-white border border-white/15">
                        {car.fuelType || 'Petrol'}
                      </span>
                    </div>

                    {/* Bottom Price + Compact Pill CTA */}
                    <div className="relative z-10 mt-5 pt-4 border-t border-line flex items-end justify-between gap-2">
                      <div>
                        <p className="text-xl font-bold tracking-[-0.025em] text-ink tabular-nums leading-none">
                          {formatPrice(car.price)}
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-ink-subtle tabular-nums">
                          {[car.transmission, car.kms ? formatKms(car.kms) : null]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </div>

                      <span className="inline-flex h-9 items-center gap-1 rounded-full bg-ink px-4 text-xs font-semibold text-canvas group-hover:bg-champagne group-hover:text-champagne-ink transition-colors shrink-0">
                        View
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/catalog"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-surface-elevated px-8 text-sm font-semibold text-ink hover:bg-champagne hover:text-champagne-ink hover:border-champagne transition-colors"
          >
            Browse Full Inventory
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
