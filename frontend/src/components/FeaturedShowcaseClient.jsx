'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import CarCard from '@/components/CarCard';
import SpotlightCard from './kinetic/SpotlightCard';

const CATEGORY_CARDS = [
  {
    index: '01',
    title: 'SUVs & Crossovers',
    subtitle: 'High-stance comfort for Gujarat highways & city roads.',
    href: '/catalog?bodyType=SUV',
    image: '/IMG_7914.JPEG',
  },
  {
    index: '02',
    title: 'Executive Sedans',
    subtitle: 'Refined cabins, low-km provenance, full service records.',
    href: '/catalog?bodyType=Sedan',
    image: '/hero_bg_real.jpg',
  },
  {
    index: '03',
    title: 'Under ₹5 Lakh',
    subtitle: 'Smart everyday hatchbacks & value-packed first drives.',
    href: '/catalog?minPrice=0&maxPrice=500000',
    image: '/image.png',
  },
  {
    index: '04',
    title: 'Automatic Drives',
    subtitle: 'Effortless AMT, CVT, and DCT models for Surat traffic.',
    href: '/catalog?transmission=Automatic',
    image: '/IMG_7914.JPEG',
  },
  {
    index: '05',
    title: 'CNG & Efficiency',
    subtitle: 'Company-fitted and RTO-endorsed CNG commuters.',
    href: '/catalog?fuelType=CNG',
    image: '/hero_bg_real.jpg',
  },
  {
    index: '06',
    title: 'Sell in 29 Min',
    subtitle: 'Instant bank transfer with zero brokerage & free RC transfer.',
    href: '/sell-your-car',
    image: '/image.png',
  },
];

export default function FeaturedShowcaseClient({ cars = [] }) {
  const hasCars = cars.length > 0;
  const itemsCount = hasCars ? cars.length : CATEGORY_CARDS.length;

  const trackSectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackSectionRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.35 });
  // Smooth horizontal glide across cards on desktop pinned scroll
  const x = useTransform(smooth, [0, 1], ['0%', hasCars ? '-58%' : '-56%']);
  const progressScale = useTransform(smooth, [0, 1], [0.08, 1]);
  const watermarkX = useTransform(smooth, [0, 1], ['6%', '-18%']);

  return (
    <section
      ref={trackSectionRef}
      className="relative bg-canvas border-t border-line md:h-[245vh]"
    >
      {/* Desktop: Pinned horizontal scroll showcase */}
      <div className="md:sticky md:top-0 md:h-[100svh] flex flex-col justify-between py-16 md:py-22 overflow-hidden">
        {/* Giant background drifting label */}
        <motion.span
          aria-hidden="true"
          style={{ x: watermarkX }}
          className="pointer-events-none hidden md:block absolute top-1/2 -translate-y-1/2 left-0 text-[clamp(7rem,19vw,19rem)] font-bold tracking-[-0.05em] text-ink/[0.03] whitespace-nowrap select-none will-change-transform"
        >
          {hasCars ? 'COLLECTION' : 'EXPLORE'}
        </motion.span>

        {/* Top Header */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 md:mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-3">
              02 · {hasCars ? 'Curated Collection' : 'Explore by Lifestyle'}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.035em] leading-[1.05] text-ink">
              {hasCars ? 'Handpicked' : 'Browse the'}{' '}
              <span className="font-editorial italic font-normal text-champagne-gradient">
                {hasCars ? 'showroom floor.' : 'collections.'}
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle tabular-nums">
              Scroll sideways · {String(itemsCount).padStart(2, '0')} items
            </span>
            <Link
              href="/catalog"
              className="group inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-surface-elevated px-5 text-sm font-medium text-ink hover:border-champagne hover:text-champagne transition-colors"
            >
              View All
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Desktop horizontal track */}
        <div className="hidden md:flex items-center relative z-10 flex-1">
          <motion.div
            style={{ x }}
            className="flex gap-6 pl-10 pr-24 will-change-transform items-stretch"
          >
            {hasCars
              ? cars.map((car, i) => (
                  <div key={car._id} className="w-[340px] lg:w-[370px] shrink-0">
                    <CarCard car={car} priority={i < 3} />
                  </div>
                ))
              : CATEGORY_CARDS.map((cat) => (
                  <Link
                    key={cat.index}
                    href={cat.href}
                    className="w-[360px] lg:w-[400px] shrink-0 block group"
                  >
                    <SpotlightCard
                      cursorLabel="EXPLORE"
                      className="h-[460px] rounded-3xl overflow-hidden border border-line bg-surface-elevated flex flex-col justify-end p-8"
                    >
                      <Image
                        src={cat.image}
                        alt={cat.title}
                        fill
                        sizes="400px"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/38 to-black/15" />

                      <div className="relative z-10 space-y-3 text-[#f4f1ea]">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#c4b5fd]">
                            {cat.index} · Collection
                          </span>
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/40 backdrop-blur-md group-hover:bg-[#7c3aed] group-hover:text-white group-hover:border-[#a78bfa] transition-colors">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                        <h3 className="text-3xl font-semibold tracking-[-0.025em]">
                          {cat.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#f4f1ea]/72">
                          {cat.subtitle}
                        </p>
                      </div>
                    </SpotlightCard>
                  </Link>
                ))}
          </motion.div>
        </div>

        {/* Mobile native swipe carousel */}
        <div className="md:hidden relative z-10 flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 pb-2 hide-scrollbar">
          {hasCars
            ? cars.map((car, i) => (
                <div key={car._id} className="w-[78vw] max-w-[320px] shrink-0 snap-center">
                  <CarCard car={car} priority={i < 2} />
                </div>
              ))
            : CATEGORY_CARDS.map((cat) => (
                <Link
                  key={cat.index}
                  href={cat.href}
                  className="relative w-[80vw] max-w-[320px] h-[380px] shrink-0 snap-center rounded-3xl overflow-hidden border border-line flex flex-col justify-end p-6"
                >
                  <Image src={cat.image} alt={cat.title} fill sizes="320px" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/35 to-transparent" />
                  <div className="relative z-10 text-[#f4f1ea] space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c4b5fd]">
                      {cat.index}
                    </span>
                    <h3 className="text-2xl font-semibold tracking-[-0.02em]">{cat.title}</h3>
                    <p className="text-xs text-[#f4f1ea]/75">{cat.subtitle}</p>
                  </div>
                </Link>
              ))}
        </div>

        {/* Desktop Scroll Progress Hairline */}
        <div className="hidden md:block relative z-10 max-w-[1440px] w-full mx-auto px-10 mt-8">
          <div className="h-[2px] w-full rounded-full bg-line overflow-hidden">
            <motion.div
              style={{ scaleX: progressScale }}
              className="h-full origin-left bg-champagne"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
