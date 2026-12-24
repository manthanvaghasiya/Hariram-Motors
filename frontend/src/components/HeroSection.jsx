'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Star,
  Pause,
  Play,
} from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from 'framer-motion';
import { IconBrandWhatsapp } from '@tabler/icons-react';
import MagneticButton from './kinetic/MagneticButton';
import {
  formatPrice,
  formatKms,
  extractImageUrl,
  getOptimizedImage,
  getCarInquiryLink,
} from '@/lib/utils';
import { EASE_ATELIER } from '@/lib/animations';

export default function HeroSection({ cars = [] }) {
  const heroCars = cars.filter((c) => c && c.images?.length > 0).slice(0, 6);
  const slides = heroCars.length > 0 ? heroCars : cars.slice(0, 6);

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.35 });

  // Reel 2 signature dual-axis scroll-split parallax:
  // Giant model wordmark drifts RIGHT while car frame glides LEFT!
  const wordmarkX = useTransform(smooth, [0, 1], ['0%', '24%']);
  const carX = useTransform(smooth, [0, 1], ['0%', '-18%']);
  const carScale = useTransform(smooth, [0, 1], [1, 0.9]);
  const fadeOut = useTransform(smooth, [0, 0.8], [1, 0.2]);

  const goNext = useCallback(() => {
    if (slides.length < 2) return;
    setDirection(1);
    setIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    if (slides.length < 2) return;
    setDirection(-1);
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goTo = (nextIdx) => {
    setDirection(nextIdx > index ? 1 : -1);
    setIndex(nextIdx);
  };

  useEffect(() => {
    if (isPaused || slides.length < 2) return;
    const timer = setInterval(goNext, 5200);
    return () => clearInterval(timer);
  }, [isPaused, slides.length, goNext, index]);

  const active = slides[index] || slides[0];
  if (!active) return null;

  const year = active.registerYear || active.year || '2024';
  const make = (active.make || 'HARIRAM').toUpperCase();
  const model = (active.model || 'MOTORS').toUpperCase().split(' ').slice(0, 2).join(' ');
  const imgRaw = active.images?.[0] ? extractImageUrl(active.images[0]) : '/IMG_7914.JPEG';
  const imgUrl = imgRaw.startsWith('/') ? imgRaw : getOptimizedImage(imgRaw, 1200, 82);
  const waLink = getCarInquiryLink(active, process.env.NEXT_PUBLIC_WHATSAPP || '+919898558222');
  const detailHref = active.isDemo ? '/catalog' : `/catalog/${active.slug}`;

  return (
    <section
      ref={sectionRef}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goNext();
        if (e.key === 'ArrowLeft') goPrev();
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[100svh] pt-24 md:pt-28 pb-10 flex flex-col justify-between bg-canvas text-ink overflow-hidden focus:outline-none"
    >
      {/* Crisp studio radial purple spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(58% 52% at 50% 48%, var(--iris-soft), transparent 72%)',
        }}
      />

      {/* TOP META BAR (Brand + Trust Rating) */}
      <motion.div
        style={{ opacity: fadeOut }}
        className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 pt-2"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
          <span className="h-1.5 w-1.5 rounded-full bg-champagne animate-atelier-pulse" />
          Varachha · Surat · Showroom
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-ink tabular-nums">
            <Star className="h-3.5 w-3.5 fill-champagne text-champagne" />
            <span>4.3</span>
            <span className="text-ink-subtle font-mono text-[10px] uppercase tracking-wider">
              Google
            </span>
          </div>
          {slides.length > 1 && (
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume showroom slider' : 'Pause showroom slider'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface-elevated text-ink-muted hover:text-champagne hover:border-champagne transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            </button>
          )}
        </div>
      </motion.div>

      {/* CENTER STAGE — GIANT WATERMARK WORDMARK + GLIDING VEHICLE */}
      <div className="relative flex-1 flex flex-col items-center justify-center w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 my-4 md:my-6">
        {/* Small Make Eyebrow */}
        <AnimatePresence mode="wait">
          <motion.p
            key={`make-${active._id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE_ATELIER }}
            className="relative z-20 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-champagne mb-1 md:mb-0"
          >
            {make} · {year}
          </motion.p>
        </AnimatePresence>

        {/* GIANT WATERMARK MODEL WORDMARK (Drifts RIGHT on scroll!) */}
        <motion.div
          style={{ x: wordmarkX }}
          aria-hidden="true"
          className="pointer-events-none select-none w-full flex items-center justify-center overflow-visible z-0 -mb-6 sm:-mb-10 md:-mb-14 will-change-transform"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={`wm-${active._id}`}
              initial={{ opacity: 0, x: direction > 0 ? 70 : -70 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -70 : 70 }}
              transition={{ duration: 0.6, ease: EASE_ATELIER }}
              className="block text-center font-extrabold uppercase tracking-[-0.045em] leading-[0.86] text-[clamp(3.6rem,15.5vw,13.5rem)] text-ink/[0.075] dark:text-ink/[0.11] whitespace-nowrap"
            >
              {model}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* FLANKING STAGE: Left Specs | Center Car | Right Price */}
        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
          {/* Left Vertical Spec Rail (Desktop) */}
          <div className="hidden lg:flex lg:col-span-2 flex-col items-start gap-4 text-left">
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
                Fuel / Trans
              </p>
              <p className="text-sm font-semibold text-ink">
                {active.fuelType || 'Petrol'} · {active.transmission || 'Manual'}
              </p>
            </div>
            <div className="h-px w-10 bg-line-strong" />
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
                Driven
              </p>
              <p className="text-sm font-semibold text-ink tabular-nums">
                {active.kms ? formatKms(active.kms) : 'Verified'}
              </p>
            </div>
            <div className="h-px w-10 bg-line-strong" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-champagne">
              {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
          </div>

          {/* Center Vehicle Stage (Glides LEFT on scroll!) */}
          <motion.div
            style={{ x: carX, scale: carScale }}
            className="lg:col-span-8 flex flex-col items-center will-change-transform relative"
          >
            {/* Soft Studio Ground Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 w-[78%] h-10 rounded-full blur-2xl bg-[#6d28d9]/18 dark:bg-[#7c3aed]/28"
            />

            <div className="relative w-full max-w-[680px] aspect-[16/10] rounded-[1.75rem] sm:rounded-[2.25rem] overflow-hidden border border-line bg-surface-elevated shadow-[0_30px_70px_-20px_rgba(109,40,217,0.18)] dark:shadow-[0_32px_80px_-20px_rgba(0,0,0,0.75)]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`img-${active._id}`}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 110 : -110, scale: 1.04 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction > 0 ? -110 : 110, scale: 0.96 }}
                  transition={{ duration: 0.58, ease: EASE_ATELIER }}
                  className="absolute inset-0"
                >
                  <Link href={detailHref} data-cursor="VIEW" className="block relative w-full h-full">
                    <Image
                      src={imgUrl}
                      alt={`${active.make} ${active.model} ${year}`}
                      fill
                      priority={index === 0}
                      unoptimized={!imgUrl.startsWith('/')}
                      sizes="(max-width: 1024px) 100vw, 680px"
                      className="object-cover object-[50%_88%]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#a78bfa]" />
                      100-Pt Certified
                    </span>
                    <span className="absolute bottom-4 left-4 font-mono text-xs text-white/90 tracking-wider uppercase">
                      {active.make} {active.model}
                    </span>
                  </Link>
                </motion.div>
              </AnimatePresence>

              {/* Left / Right Slide Controls */}
              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous showcase vehicle"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/30 bg-black/55 hover:bg-[#6d28d9] hover:border-[#6d28d9] text-[#ffffff] hover:text-[#ffffff] shadow-lg backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5 text-[#ffffff]" strokeWidth={2.25} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next showcase vehicle"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/30 bg-black/55 hover:bg-[#6d28d9] hover:border-[#6d28d9] text-[#ffffff] hover:text-[#ffffff] shadow-lg backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5 text-[#ffffff]" strokeWidth={2.25} />
                  </button>
                </>
              )}
            </div>
          </motion.div>

          {/* Right Price Callout (Desktop) */}
          <div className="hidden lg:flex lg:col-span-2 flex-col items-end text-right gap-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
              Showroom Price
            </p>
            <AnimatePresence mode="wait">
              <motion.p
                key={`price-${active._id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.38, ease: EASE_ATELIER }}
                className="text-3xl xl:text-[34px] font-bold tracking-[-0.03em] text-champagne tabular-nums leading-none"
              >
                {formatPrice(active.price)}
              </motion.p>
            </AnimatePresence>
            <p className="text-xs text-ink-muted">Transparent · Zero fees</p>
          </div>
        </div>

        {/* Mobile Inline Price + Specs */}
        <div className="lg:hidden mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center">
          <span className="text-2xl font-bold text-champagne tabular-nums">
            {formatPrice(active.price)}
          </span>
          <span className="text-ink-subtle">·</span>
          <span className="text-xs font-medium text-ink-muted">
            {[active.fuelType, active.transmission, active.kms ? formatKms(active.kms) : null]
              .filter(Boolean)
              .join(' · ')}
          </span>
        </div>

        {/* CTAs */}
        <div className="relative z-20 mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton>
            <Link
              href={detailHref}
              data-cursor="OPEN"
              className="inline-flex h-12 sm:h-13 items-center gap-2 rounded-full bg-champagne px-7 text-sm font-semibold text-champagne-ink hover:bg-champagne-hover transition-colors shadow-[0_12px_30px_-8px_rgba(109,40,217,0.45)]"
            >
              Inspect Vehicle
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </MagneticButton>
          <MagneticButton>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 sm:h-13 items-center gap-2 rounded-full border border-line-strong bg-surface-elevated px-6 text-sm font-semibold text-ink hover:border-champagne hover:text-champagne transition-colors"
            >
              <IconBrandWhatsapp size={18} stroke={2} className="text-[#25D366]" />
              Book on WhatsApp
            </a>
          </MagneticButton>
        </div>
      </div>

      {/* BOTTOM SLIDE DOTS + JUMP LINKS */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a
          href="#fleet"
          className="hidden sm:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle hover:text-champagne transition-colors"
        >
          Browse Collection ↓
        </a>

        {/* Pagination Dots with Live Auto-Play Progress Bar */}
        <div className="flex items-center gap-2" role="tablist" aria-label="Featured vehicles">
          {slides.map((s, i) => {
            const isActive = i === index;
            return (
              <button
                key={s._id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View ${s.make} ${s.model}`}
                onClick={() => goTo(i)}
                className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'w-12 bg-champagne/25'
                    : 'w-2 bg-line-strong hover:bg-champagne/60'
                }`}
              >
                {isActive && (
                  <motion.span
                    key={`progress-${index}-${isPaused}`}
                    initial={{ scaleX: isPaused ? 1 : 0 }}
                    animate={{ scaleX: 1 }}
                    transition={
                      isPaused
                        ? { duration: 0 }
                        : { duration: 5.2, ease: 'linear' }
                    }
                    className="block h-full w-full origin-left rounded-full bg-champagne"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-5 sm:pr-20 lg:pr-24 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
          <a href="#compare-race" className="hover:text-champagne transition-colors">
            Compare Race
          </a>
          <a href="#emi-studio" className="hover:text-champagne transition-colors">
            EMI Calc
          </a>
        </div>
      </div>
    </section>
  );
}
