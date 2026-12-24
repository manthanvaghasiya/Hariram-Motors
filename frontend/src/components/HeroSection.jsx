'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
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

// Studio background-removed transparent PNG/WebP cutouts for flagship showroom lineup
const HERO_CUTOUTS = {
  '6b23a11d34f037c567d8e943': '/hero-cutouts/6b23a11d34f037c567d8e943.webp', // Mercedes-Benz C250D
  '6b2288bd34f037c567d8e2f3': '/hero-cutouts/6b2288bd34f037c567d8e2f3.webp', // Mahindra Scorpio-N
  '6b11581b1276511365b53edc': '/hero-cutouts/6b11581b1276511365b53edc.webp', // Tata Harrier
  '6b16c43cb5b2f72c7ce9a2b1': '/hero-cutouts/6b16c43cb5b2f72c7ce9a2b1.webp', // Kia Seltos
  '6b28cba1b496f2aa44ef5ba1': '/hero-cutouts/6b28cba1b496f2aa44ef5ba1.webp', // Audi A4
  '6b2a42abf1d814ba7926a852': '/hero-cutouts/6b2a42abf1d814ba7926a852.webp', // Mahindra XUV300
};

const CUTOUT_ORDER = Object.keys(HERO_CUTOUTS);

export default function HeroSection({ cars = [] }) {
  // Prioritize the 6 diverse studio-cutout flagship vehicles first, then fall back to live stock
  const slides = useMemo(() => {
    const cutoutCars = CUTOUT_ORDER.map((id) => cars.find((c) => c?._id === id)).filter(Boolean);
    if (cutoutCars.length >= 3) {
      return cutoutCars.slice(0, 6);
    }
    const withImg = cars.filter((c) => c && c.images?.length > 0);
    return (withImg.length > 0 ? withImg : cars).slice(0, 6);
  }, [cars]);

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.35 });

  // Dual-axis scroll-split parallax: giant watermark glides RIGHT while floating cutout drives LEFT
  const wordmarkX = useTransform(smooth, [0, 1], ['0%', '26%']);
  const carX = useTransform(smooth, [0, 1], ['0%', '-20%']);
  const carScale = useTransform(smooth, [0, 1], [1, 0.9]);
  const fadeOut = useTransform(smooth, [0, 0.8], [1, 0.15]);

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

  const cutoutSrc = HERO_CUTOUTS[active._id] || null;
  const imgRaw = active.images?.[0] ? extractImageUrl(active.images[0]) : '/IMG_7914.JPEG';
  const fallbackUrl = imgRaw.startsWith('/') ? imgRaw : getOptimizedImage(imgRaw, 1200, 82);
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
      {/* Clean Architectural Studio Backdrop Glow (separates white & dark paint cleanly) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 52%, rgba(109,40,217,0.12), rgba(243,238,255,0.45) 45%, transparent 76%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-surface-elevated/90 via-surface-elevated/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute inset-0"
        style={{
          background:
            'radial-gradient(58% 48% at 50% 54%, rgba(167,139,250,0.22), transparent 72%)',
        }}
      />

      {/* TOP META BAR */}
      <motion.div
        style={{ opacity: fadeOut }}
        className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 pt-2"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated/90 backdrop-blur-md px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
          <span className="h-1.5 w-1.5 rounded-full bg-champagne animate-atelier-pulse" />
          Varachha · Surat · Showroom
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-elevated/90 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-ink tabular-nums">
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

      {/* CENTER STAGE — GIANT WATERMARK + FLOATING TRANSPARENT CAR CUTOUT */}
      <div className="relative flex-1 flex flex-col items-center justify-center w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 my-2 sm:my-4">
        {/* Make + Year Eyebrow */}
        <AnimatePresence mode="wait">
          <motion.p
            key={`make-${active._id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE_ATELIER }}
            className="relative z-20 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.38em] text-champagne mb-2 sm:mb-1"
          >
            {make} · {year}
          </motion.p>
        </AnimatePresence>

        {/* FULL-BLEED STACK: Giant Wordmark behind floating transparent car */}
        <div className="relative w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-6">
          {/* Left Vertical Spec Rail (Desktop) */}
          <div className="hidden lg:flex lg:col-span-2 flex-col items-start gap-4 text-left relative z-20">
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
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-champagne tabular-nums">
              {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
          </div>

          {/* Center Showroom Stage (Giant Wordmark + Transparent Floating Car) */}
          <div className="lg:col-span-8 relative flex flex-col items-center justify-center min-h-[300px] sm:min-h-[420px] md:min-h-[460px]">
            {/* GIANT WATERMARK MODEL WORDMARK (Drifts RIGHT on scroll!) */}
            <motion.div
              style={{ x: wordmarkX }}
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 top-[2%] sm:top-[0%] md:-top-[2%] flex items-start justify-center overflow-visible z-0 will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={`wm-${active._id}`}
                  initial={{ opacity: 0, x: direction > 0 ? 90 : -90 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -90 : 90 }}
                  transition={{ duration: 0.62, ease: EASE_ATELIER }}
                  className="block text-center font-extrabold uppercase tracking-[-0.05em] leading-[0.82] text-[clamp(3.6rem,14vw,12rem)] text-ink/[0.08] dark:text-[#c4b5fd]/[0.14] whitespace-nowrap"
                >
                  {model}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Studio Floor Horizon Ellipse (makes white & dark cars pop!) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 w-[84%] max-w-[680px] h-14 sm:h-16 rounded-[100%] bg-[#120e1c]/[0.16] dark:bg-black/65 blur-2xl z-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 w-[70%] max-w-[560px] h-5 sm:h-6 rounded-[100%] bg-[#4c1d95]/[0.28] dark:bg-[#a78bfa]/[0.22] blur-xl z-0"
            />

            {/* Floating Car Cutout (Glides LEFT on scroll!) */}
            <motion.div
              style={{ x: carX, scale: carScale }}
              className="relative z-10 w-full max-w-[760px] aspect-[16/9] sm:aspect-[18/9] flex items-end justify-center pt-10 sm:pt-14 pb-3 sm:pb-5 will-change-transform"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`car-${active._id}`}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 120 : -120, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction > 0 ? -120 : 120, scale: 0.96 }}
                  transition={{ duration: 0.58, ease: EASE_ATELIER }}
                  className="relative w-full h-full flex items-end justify-center"
                >
                  <Link
                    href={detailHref}
                    data-cursor="VIEW"
                    aria-label={`Inspect ${active.make} ${active.model} ${year}`}
                    className="relative block w-full h-full group"
                  >
                    {cutoutSrc ? (
                      <Image
                        src={cutoutSrc}
                        alt={`${active.make} ${active.model} ${year} — transparent studio view`}
                        fill
                        priority={index === 0}
                        sizes="(max-width: 1024px) 96vw, 760px"
                        className="object-contain object-bottom drop-shadow-[0_22px_26px_rgba(18,14,28,0.28)] dark:drop-shadow-[0_28px_36px_rgba(0,0,0,0.85)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="relative w-full h-full rounded-[2rem] overflow-hidden border border-line bg-surface-elevated shadow-2xl">
                        <Image
                          src={fallbackUrl}
                          alt={`${active.make} ${active.model} ${year}`}
                          fill
                          priority={index === 0}
                          unoptimized={!fallbackUrl.startsWith('/')}
                          sizes="(max-width: 1024px) 96vw, 760px"
                          className="object-cover object-[50%_88%]"
                        />
                      </div>
                    )}
                  </Link>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Left / Right Floating Studio Arrows */}
            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous showcase vehicle"
                  className="absolute -left-1 sm:left-0 top-1/2 -translate-y-1/2 z-30 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-line-strong bg-canvas/90 hover:bg-[#6d28d9] hover:border-[#6d28d9] text-ink hover:text-[#ffffff] shadow-md backdrop-blur-md transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={2.2} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next showcase vehicle"
                  className="absolute -right-1 sm:right-0 top-1/2 -translate-y-1/2 z-30 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-line-strong bg-canvas/90 hover:bg-[#6d28d9] hover:border-[#6d28d9] text-ink hover:text-[#ffffff] shadow-md backdrop-blur-md transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={2.2} />
                </button>
              </>
            )}
          </div>

          {/* Right Price Callout (Desktop) */}
          <div className="hidden lg:flex lg:col-span-2 flex-col items-end text-right gap-2 relative z-20">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-champagne-soft border border-champagne/25 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-champagne">
              <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
              100-Pt Certified
            </span>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle mt-2">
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
        <div className="lg:hidden mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center relative z-20">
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
        <div className="relative z-20 mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3">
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
